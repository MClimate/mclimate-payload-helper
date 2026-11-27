import { byteArrayParser } from '@/helpers'
import { CustomError } from '@/utils'

/*
 * Inepro LoRaWAN add-on (the "inepro RS485 Gateway"): reads an inepro Pro380-Mod (three-phase) or PRO1
 * (single-phase) electricity meter over RS485 Modbus and sends the readings over LoRaWAN, Class C.
 * Source: "Inepro RS485 Gateway - LoRaWAN uplink & downlink payload specification" v3 (November 2026),
 * firmware SW 0x10 / HW 0x11.
 *
 * An uplink is a chain of fixed-length messages, each starting with its command byte: zero or more command
 * responses first, then exactly one data message - 0x01 live data (41 bytes) or 0x03 energy data (26 bytes).
 * All multi-byte fields are big-endian. The shared commandsReadingHelper is not used: 0x06, 0x07 and 0x14 mean
 * something else on other devices, and the data message is not a trailing keep-alive of one fixed length.
 *
 * Every measurement has its own "not available" code (the extreme of its encoding, spec section 4.3). It is
 * decoded as null, never as 0: on this device a 0 is a real reading.
 */

export type IneproCurrentDirection = 'forward' | 'reverse'

export interface IneproLiveData {
	// active power, W, 0.1 W resolution; negative = export
	totalActivePower: number | null
	l1ActivePower: number | null
	l2ActivePower: number | null
	l3ActivePower: number | null
	// phase voltage, V, 0.1 V resolution
	l1Voltage: number | null
	l2Voltage: number | null
	l3Voltage: number | null
	// phase current, A, 0.01 A resolution
	l1Current: number | null
	l2Current: number | null
	l3Current: number | null
	// Hz, 45.0 - 70.4
	gridFrequency: number | null
	// -1.00 ... +1.00
	totalPowerFactor: number | null
	// meter register 4015, 0 = OK; null = the status burst failed
	meterErrorCode: number | null
	l1CurrentDirection: IneproCurrentDirection | null
	l2CurrentDirection: IneproCurrentDirection | null
	l3CurrentDirection: IneproCurrentDirection | null
}

export interface IneproEnergyData {
	// Unix epoch seconds at which the energy registers were read; null = no UTC acquired yet since the last reset
	energyTimestamp: number | null
	// kWh, 0.01 kWh resolution
	forwardActiveEnergy: number | null
	reverseActiveEnergy: number | null
	t1ForwardActiveEnergy: number | null
	t2ForwardActiveEnergy: number | null
	// kVArh, 0.01 kVArh resolution
	totalReactiveEnergy: number | null
	// 1 = T1, 2 = T2, 0 = tariff not recognised; null = the energy burst failed
	activeTariff: number | null
	// false for the "unsaved" tariff values 0x11 / 0x12
	activeTariffSaved: boolean | null
}

export interface IneproModbusRegister {
	address: number
	addressHex: string
	// 1 = configuration register (uint16), 2 = measurement / energy register (Float ABCD)
	count: number
	rawValue: string
	value: number | null
}

const LIVE_DATA = 0x01
const ENERGY_DATA = 0x03

// total length of every message, command byte included (spec sections 4.2 - 4.7)
const MESSAGE_LENGTHS: Record<number, number> = {
	0x01: 41, // live data
	0x03: 26, // energy data
	0x04: 3, // device version
	0x06: 8, // Modbus register read response
	0x07: 2, // meter fault event
	0x12: 2, // keep-alive period
	0x14: 2, // energy uplink period
	0x19: 2, // join retry period
	0x1b: 2, // uplink type
	0x1d: 3, // watchdog parameters
	0xa0: 5, // FUOTA bytes written
	0xa4: 2, // LoRaWAN region
}

const POWER_NOT_AVAILABLE = -0x80000000 // 0x80000000 read as int32
const UINT32_NOT_AVAILABLE = 0xffffffff

const toHex = (byte: number) => byte.toString(16).padStart(2, '0')

const uint16 = (b: number[], i: number) => (b[i] << 8) | b[i + 1]

const int32 = (b: number[], i: number) => (b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]

const uint32 = (b: number[], i: number) => int32(b, i) >>> 0

const scale = (raw: number, divisor: number, decimals: number) => Number((raw / divisor).toFixed(decimals))

const currentDirection = (byte: number): IneproCurrentDirection | null => {
	if (byte === 0) return 'forward'
	if (byte === 1) return 'reverse'
	return null // 0xFF: the register held neither ASCII "F" nor "R", or the status burst failed
}

const decodeLiveData = (b: number[]): IneproLiveData => {
	const power = (i: number) => {
		const raw = int32(b, i)
		return raw === POWER_NOT_AVAILABLE ? null : scale(raw, 10, 1)
	}
	const voltage = (i: number) => {
		const raw = uint16(b, i)
		return raw === 0xffff ? null : scale(raw, 10, 1)
	}
	const current = (i: number) => {
		const raw = uint32(b, i)
		return raw === UINT32_NOT_AVAILABLE ? null : scale(raw, 100, 2)
	}
	const powerFactor = b[36] >= 0x80 ? b[36] - 0x100 : b[36]

	return {
		totalActivePower: power(1),
		l1ActivePower: power(5),
		l2ActivePower: power(9),
		l3ActivePower: power(13),
		l1Voltage: voltage(17),
		l2Voltage: voltage(19),
		l3Voltage: voltage(21),
		l1Current: current(23),
		l2Current: current(27),
		l3Current: current(31),
		// (Hz - 45) x 10
		gridFrequency: b[35] === 0xff ? null : Number((b[35] / 10 + 45).toFixed(1)),
		// PF x 100, int8; -128 (0x80) = not available
		totalPowerFactor: powerFactor === -0x80 ? null : scale(powerFactor, 100, 2),
		meterErrorCode: b[37] === 0xff ? null : b[37],
		l1CurrentDirection: currentDirection(b[38]),
		l2CurrentDirection: currentDirection(b[39]),
		l3CurrentDirection: currentDirection(b[40]),
	}
}

const decodeEnergyData = (b: number[]): IneproEnergyData => {
	const energy = (i: number) => {
		const raw = uint32(b, i)
		return raw === UINT32_NOT_AVAILABLE ? null : scale(raw, 100, 2)
	}
	const timestamp = uint32(b, 1)
	const tariff = b[25]

	return {
		energyTimestamp: timestamp === 0 ? null : timestamp,
		forwardActiveEnergy: energy(5),
		reverseActiveEnergy: energy(9),
		t1ForwardActiveEnergy: energy(13),
		t2ForwardActiveEnergy: energy(17),
		totalReactiveEnergy: energy(21),
		// 0x01 = T1, 0x02 = T2, 0x11 / 0x12 = T1 / T2 not saved, 0x00 = not recognised, 0xFF = not available
		activeTariff: tariff === 0xff ? null : tariff & 0x0f,
		activeTariffSaved: tariff === 0xff ? null : (tariff & 0xf0) === 0,
	}
}

const decodeModbusRegister = (b: number[]): IneproModbusRegister => {
	const count = b[3]
	const register: IneproModbusRegister = {
		address: uint16(b, 1),
		addressHex: `${toHex(b[1])}${toHex(b[2])}`.toUpperCase(),
		count,
		rawValue: '',
		value: null,
	}
	if (count === 1) {
		// configuration register: only B4-B5 are meaningful, B6-B7 are 0x00
		register.rawValue = `${toHex(b[4])}${toHex(b[5])}`.toUpperCase()
		register.value = uint16(b, 4)
	} else {
		// measurement / energy register: IEEE 754 float, big-endian (Modbus "Float ABCD")
		register.rawValue = b.slice(4, 8).map(toHex).join('').toUpperCase()
		if (count === 2) {
			const value = new DataView(new Uint8Array(b.slice(4, 8)).buffer).getFloat32(0, false)
			// a float32 carries ~7 significant digits: 230.2, not 230.1999969
			register.value = Number.isFinite(value) ? Number(value.toPrecision(7)) : null
		}
	}
	return register
}

export const ineproLorawanAddonPayloadParser = (hexData: string) => {
	const deviceData: Record<string, unknown> = {}

	try {
		if (hexData) {
			const bytes = byteArrayParser(hexData)
			if (!bytes) return

			const decodeMessage = (message: number[], offset: number) => {
				switch (message[0]) {
					case LIVE_DATA:
						Object.assign(deviceData, decodeLiveData(message))
						break
					case ENERGY_DATA:
						Object.assign(deviceData, decodeEnergyData(message))
						break
					case 0x04:
						// same convention as the other devices: the hex digits are read as decimal (0x11 -> 11 = R1.1)
						deviceData.deviceVersions = {
							hardware: Number(toHex(message[1])),
							software: Number(toHex(message[2])),
						}
						break
					case 0x06:
						deviceData.modbusRegister = decodeModbusRegister(message)
						break
					case 0x07:
						// 0x01 (timeout) is the only reason sent by firmware 1.0
						deviceData.meterFaultCode = message[1]
						deviceData.meterFaultReason = message[1] === 0x01 ? 'timeout' : 'unknown'
						break
					case 0x12:
						// live (0x01) uplink period in minutes, 0 = periodic live uplink disabled
						deviceData.keepAliveTime = message[1]
						break
					case 0x14:
						// energy (0x03) uplink period in minutes
						deviceData.energyUplinkPeriod = message[1]
						break
					case 0x19:
						deviceData.joinRetryPeriod = (message[1] * 5) / 60
						break
					case 0x1b:
						deviceData.uplinkType = toHex(message[1])
						break
					case 0x1d:
						deviceData.watchDogParams = {
							wdpC: message[1] === 0 ? false : message[1],
							wdpUc: message[2] === 0 ? false : message[2],
						}
						break
					case 0xa0:
						// bytes written so far; the platform's FUOTA flow reads this pair
						deviceData.fuota = {
							fuota_address: uint32(message, 1),
							fuota_address_raw: hexData.substr((offset + 1) * 2, 8),
						}
						break
					case 0xa4:
						// 0 = EU868, 1 = AS923, 2 = AU915, 3 = US915, 0xFF = other
						deviceData.region = message[1]
						break
				}
			}

			let i = 0
			while (i < bytes.length) {
				const length = MESSAGE_LENGTHS[bytes[i]]
				if (!length || i + length > bytes.length) {
					// An unknown code (e.g. a response added by a newer firmware) or a cut message: its length is
					// unknown, so nothing after it can be walked. The data message is always last, so it can still
					// be found at the end of the payload.
					for (const command of [LIVE_DATA, ENERGY_DATA]) {
						const start = bytes.length - MESSAGE_LENGTHS[command]
						if (start > i && bytes[start] === command) {
							decodeMessage(bytes.slice(start), start)
							break
						}
					}
					break
				}
				decodeMessage(bytes.slice(i, i + length), i)
				i += length
			}

			return deviceData
		}
	} catch (e) {
		throw new CustomError({
			message: `Unhandled data`,
			hexData: hexData,
			deviceType: 'inepro_lorawan_addon',
			originalError: e as Error,
		})
	}
}
