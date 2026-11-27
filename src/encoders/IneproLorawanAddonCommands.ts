import { GeneralCommands } from '@/encoders'
import { IneproLorawanAddonCommandTypes, DeviceCommandSchemas } from '@/encoders/types'
import { BaseCommand } from '@/encoders'
import { ZodError, ZodTypeAny } from 'zod'
import { CustomError, dec2hex, decToHex } from '@/utils'

const schemas = DeviceCommandSchemas.IneproLorawanAddonCommandSchemas

// Validates params with the command's schema; wraps any failure in CustomError like the other command classes.
const validate = (command: string, schema: ZodTypeAny, params: unknown) => {
	try {
		schema.parse(params)
	} catch (e) {
		throw new CustomError({
			message:
				e instanceof ZodError ? `Zod validation error during ${command} execution` : `Error during ${command} execution`,
			command,
			originalError: e as Error,
		})
	}
}

// Inepro LoRaWAN add-on (inepro RS485 Gateway for the Pro380-Mod / PRO1 meters), payload specification v3.
// The family commands (0x02, 0x04, 0x10, 0x11, 0x12, 0x19, 0x1B, 0x1C, 0x1D, 0xA4) come from GeneralCommands;
// setKeepAlive is overridden because 0 is valid here (it disables the periodic live uplink). No applyMixins:
// it would copy GeneralCommands.setKeepAlive back over the override (TFlood / TValve do the same).
export class IneproLorawanAddonCommands extends GeneralCommands {
	static setKeepAlive(params: IneproLorawanAddonCommandTypes.SetKeepAliveParams) {
		validate('SetKeepAlive', schemas.setKeepAlive, params)
		return new BaseCommand('SetKeepAlive', 0x02, decToHex(params.time))
	}

	static writeModbusRegister(params: IneproLorawanAddonCommandTypes.WriteModbusRegisterParams) {
		validate('WriteModbusRegister', schemas.writeModbusRegister, params)
		return new BaseCommand('WriteModbusRegister', 0x05, dec2hex(params.address), dec2hex(params.value))
	}

	static readModbusRegister(params: IneproLorawanAddonCommandTypes.ReadModbusRegisterParams) {
		validate('ReadModbusRegister', schemas.readModbusRegister, params)
		return new BaseCommand('ReadModbusRegister', 0x06, dec2hex(params.address), decToHex(params.count))
	}

	static forceLiveUplink() {
		return new BaseCommand('ForceLiveUplink', 0x08)
	}

	static forceEnergyUplink() {
		return new BaseCommand('ForceEnergyUplink', 0x09)
	}

	static setEnergyUplinkPeriod(params: IneproLorawanAddonCommandTypes.SetEnergyUplinkPeriodParams) {
		validate('SetEnergyUplinkPeriod', schemas.setEnergyUplinkPeriod, params)
		return new BaseCommand('SetEnergyUplinkPeriod', 0x13, decToHex(params.period))
	}

	static getEnergyUplinkPeriod() {
		return new BaseCommand('GetEnergyUplinkPeriod', 0x14)
	}

	static setActiveTariff(params: IneproLorawanAddonCommandTypes.SetActiveTariffParams) {
		validate('SetActiveTariff', schemas.setActiveTariff, params)
		return new BaseCommand('SetActiveTariff', 0x15, decToHex(params.tariff))
	}

	static resetTripCounter() {
		return new BaseCommand('ResetTripCounter', 0x16)
	}

	static setCombinationCode(params: IneproLorawanAddonCommandTypes.SetCombinationCodeParams) {
		validate('SetCombinationCode', schemas.setCombinationCode, params)
		return new BaseCommand('SetCombinationCode', 0x17, decToHex(params.code))
	}

	static restartDevice() {
		return new BaseCommand('RestartDevice', 0xa5)
	}
}
