import { commandsReadingHelper } from '@/decoders/commandsReadingHelper'
import { DeviceType } from '@/decoders/payloadParsers/types'
import { decbin, byteArrayParser } from '@/helpers'
import { CustomError } from '@/utils'

// Manual-change notification -> the state key(s) it updates. Fan speed is reported on the display
// scale (0 Auto / 2 Low / 4 Medium / 6 High), which is both the fan speed setting and the keepalive's
// displayedFanSpeed.
const FCT_MANUAL_TO_STATE: Array<[string, string[]]> = [
	['manualTargetTemperatureUpdate', ['targetTemperature']],
	['manualDeviceStatusUpdate', ['deviceStatus']],
	['manualOperationalModeUpdate', ['operationalMode']],
	['manualFanSpeedUpdate', ['fanSpeed', 'displayedFanSpeed']],
]

export const FanCoilThermostatPayloadParser = (hexData: string) => {
	const deviceData: Record<string, unknown> = {}

	try {
		const calculateTemperature = (rawData: number) => (rawData - 400) / 10
		const calculateHumidity = (rawData: number) => (rawData * 100) / 256

		const handleKeepAliveData = (bytesArray: number[]) => {
			const tempDec = parseInt(`${decbin(bytesArray[1])}${decbin(bytesArray[2])}`, 2)
			const temperatureValue = calculateTemperature(tempDec)
			const humidityValue = calculateHumidity(bytesArray[3])
			const targetTemperature = parseInt(`${decbin(bytesArray[4])}${decbin(bytesArray[5])}`, 2) / 10
			const operationalMode = bytesArray[6]
			const displayedFanSpeed = bytesArray[7]
			const actualFanSpeed = bytesArray[8]
			const valveStatus = bytesArray[9]
			const deviceStatus = bytesArray[10]
			const keepaliveData = {
				sensorTemperature: Number(temperatureValue.toFixed(2)),
				relativeHumidity: Number(humidityValue.toFixed(2)),
				targetTemperature,
				operationalMode,
				displayedFanSpeed,
				actualFanSpeed,
				valveStatus,
				deviceStatus,
			}
			Object.assign(deviceData, { ...deviceData }, { ...keepaliveData })
		}

		// Q: error handling
		if (hexData) {
			const byteArray = byteArrayParser(hexData)
			if (!byteArray) return

			if (byteArray[0] == 1) {
				// its a keeapalive
				handleKeepAliveData(byteArray)
			} else {
				// parse command answers
				const data = commandsReadingHelper(hexData, 22, DeviceType.FanCoilThermostat) as Record<string, unknown> | undefined
				if (!data) return

				const shouldKeepAlive = Object.prototype.hasOwnProperty.call(data, 'decodeKeepalive')
				if ('decodeKeepalive' in data) {
					delete data.decodeKeepalive
				}

				Object.assign(deviceData, { ...deviceData }, { ...data })

				// get only keepalive from device response
				if (shouldKeepAlive) {
					const keepaliveData = hexData.slice(-22)
					const dataToPass = byteArrayParser(keepaliveData)
					if (!dataToPass) return

					handleKeepAliveData(dataToPass)
				}

				// A manual (front-panel) change notification carries the device's NEW value, so it also
				// updates the matching state key. Applied after the keepalive so the reported change wins.
				// 0x30 all firmware; 0x20/0x21/0x22 fw >= 2.6. The manual*Update keys stay: consumers
				// (lorawan-broker) use them to detect the manual change and create the manual boost.
				for (const [manualKey, stateKeys] of FCT_MANUAL_TO_STATE) {
					const value = deviceData[manualKey]
					if (typeof value === 'number' && Number.isFinite(value)) {
						for (const key of stateKeys) deviceData[key] = value
					}
				}
			}
			return deviceData
		}
	} catch (e) {
		throw new CustomError({
			message: `Unhandled data`,
			hexData: hexData,
			deviceType: 'fan_coil_thermostat',
			originalError: e as Error,
		})
	}
}
