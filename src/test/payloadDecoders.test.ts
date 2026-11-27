import { uplinkPayloadParser } from '@/decoders/payloadParsers'
import { DeviceType } from '@/decoders/payloadParsers/types'

describe('Vicki payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('811BAF4BAB2A129030', DeviceType.Vicki)).toStrictEqual({
			reason: 129,
			targetTemperature: 27,
			sensorTemperature: 25.88238397927527,
			relativeHumidity: 29.296875,
			motorRange: 554,
			motorPosition: 427,
			batteryVoltage: 2.9,
			openWindow: false,
			highMotorConsumption: false,
			lowMotorConsumption: false,
			brokenSensor: false,
			childLock: false,
			calibrationFailed: false,
			attachedBackplate: true,
			perceiveAsOnline: true,
			antiFreezeProtection: false,
			d2dCommunicationReliable: false,
			batteryTooLow: false,
			targetTemperatureFloat: '27.00',
			valveOpenness: 23,
		})
	})

	test('keepalive with response of commands', () => {
		expect(uplinkPayloadParser('56011203042643811BAF4BAB2A129030', DeviceType.Vicki)).toStrictEqual({
			reason: 129,
			targetTemperature: 27,
			sensorTemperature: 25.88238397927527,
			relativeHumidity: 29.296875,
			motorRange: 554,
			motorPosition: 427,
			batteryVoltage: 2.9,
			openWindow: false,
			highMotorConsumption: false,
			lowMotorConsumption: false,
			brokenSensor: false,
			childLock: false,
			calibrationFailed: false,
			attachedBackplate: true,
			perceiveAsOnline: true,
			antiFreezeProtection: false,
			d2dCommunicationReliable: false,
			batteryTooLow: false,
			targetTemperatureFloat: '27.00',
			valveOpenness: 23,
			keepAliveTime: 3,
			deviceVersions: {
				hardware: 26,
				software: 43,
			},
			ledDisplayTempUnits: 1,
		})
	})
	test('keepalive with response of commands heating events', () => {
		expect(
			uplinkPayloadParser(
				'5A02070100DC1F080101021F090100F01F060F00B4400000000000000000000000000000000000000000',
				DeviceType.Vicki,
			),
		).toStrictEqual({
			heatingEventGroup: '16-19',
			heatingEvents: [
				{
					index: 16,
					start: '07:01',
					targetTemperature: 22,
					weekdays: {
						monday: true,
						tuesday: true,
						wednesday: true,
						thursday: true,
						friday: true,
						saturday: false,
						sunday: false,
					},
				},
				{
					index: 17,
					start: '08:01',
					targetTemperature: 25.8,
					weekdays: {
						monday: true,
						tuesday: true,
						wednesday: true,
						thursday: true,
						friday: true,
						saturday: false,
						sunday: false,
					},
				},
				{
					index: 18,
					start: '09:01',
					targetTemperature: 24,
					weekdays: {
						monday: true,
						tuesday: true,
						wednesday: true,
						thursday: true,
						friday: true,
						saturday: false,
						sunday: false,
					},
				},
				{
					index: 19,
					start: '06:15',
					targetTemperature: 18,
					weekdays: {
						monday: false,
						tuesday: false,
						wednesday: false,
						thursday: false,
						friday: false,
						saturday: false,
						sunday: true,
					},
				},
			],
		})
	})
	test('keepalive with response of commands heating events active', () => {
		expect(uplinkPayloadParser('5C0A0103016C00078003811BAF4BAB2A129030', DeviceType.Vicki)).toStrictEqual({
			heatingSchedule: { start: '1 November', end: '1 April' },
			heatingEventStates: {
				'0': true,
				'1': true,
				'2': false,
				'3': false,
				'4': false,
				'5': false,
				'6': false,
				'7': false,
				'8': false,
				'9': false,
				'10': false,
				'11': false,
				'12': false,
				'13': false,
				'14': false,
				'15': true,
				'16': true,
				'17': true,
				'18': true,
				'19': false,
			},
			reason: 129,
			targetTemperature: 27,
			sensorTemperature: 25.88238397927527,
			relativeHumidity: 29.296875,
			motorRange: 554,
			motorPosition: 427,
			batteryVoltage: 2.9,
			openWindow: false,
			highMotorConsumption: false,
			lowMotorConsumption: false,
			brokenSensor: false,
			childLock: false,
			calibrationFailed: false,
			attachedBackplate: true,
			perceiveAsOnline: true,
			antiFreezeProtection: false,
			d2dCommunicationReliable: false,
			batteryTooLow: false,
			targetTemperatureFloat: '27.00',
			valveOpenness: 23,
		})
	})
	test('response of commands without keepalive', () => {
		expect(
			uplinkPayloadParser(
				'04264312031301032A211400150A1E420218011B00193C1D02181F003F01F43D00D34B4601030A4A3C5A07500064',
				DeviceType.Vicki,
			),
		).toStrictEqual({
			deviceVersions: { hardware: 26, software: 43 },
			keepAliveTime: 3,
			openWindowParams: {
				enabled: true,
				duration: 15,
				motorPosition: 554,
				delta: 1,
			},
			childLock: false,
			temperatureRangeSettings: { min: 10, max: 30 },
			tempHysteresis: 0.2,
			operationalMode: '01',
			uplinkType: '00',
			joinRetryPeriod: 5,
			watchDogParams: { wdpC: 2, wdpUc: 24 },
			primaryOperationalMode: '00',
			integralValue: 50,
			integralGain: '0.41268',
			openWindowPrecisely: { enabled: true, duration: 15, delta: 1 },
			antiFreezeParams: {
				activatedTemperature: 6,
				deactivatedTemperature: 9,
				targetTemperature: 7,
			},
			valveOpennessRangeInPercentage: { min: 0, max: 100 },
		})
	})

	test('keepalive with undefined response of command', () => {
		expect(uplinkPayloadParser('12039902042643811BAF4BAB2A129030', DeviceType.Vicki)).toStrictEqual({
			keepAliveTime: 3,
			reason: 129,
			targetTemperature: 27,
			sensorTemperature: 25.88238397927527,
			relativeHumidity: 29.296875,
			motorRange: 554,
			motorPosition: 427,
			batteryVoltage: 2.9,
			openWindow: false,
			highMotorConsumption: false,
			lowMotorConsumption: false,
			brokenSensor: false,
			childLock: false,
			calibrationFailed: false,
			attachedBackplate: true,
			perceiveAsOnline: true,
			antiFreezeProtection: false,
			d2dCommunicationReliable: false,
			batteryTooLow: false,
			targetTemperatureFloat: '27.00',
			valveOpenness: 23,
		})
	})
	test('keepalive with response of debug command', () => {
		expect(
			uplinkPayloadParser(
				'25028EC83700220000986000C54600002700000300000000000000001500C585A0000023C0811BA24A0E0E22F030',
				DeviceType.Vicki,
			),
		).toStrictEqual({
			debug: {
				batterySubrange: 2,
				motorCurrentConsumption: 568,
				powerSupplyVoltageMeasured: 3200,
				daysSinceLastDeviceReset: 55,
				detectedMotorOverVoltages: 0,
				motorHardwareDriverType: 2,
				temperatureSensorModel: 2,
				motorTotalTravelSteps: 39008,
				packetsSentOnSF7: 50502,
				packetsSentOnSF8: 39,
				packetsSentOnSF9: 3,
				packetsSentOnSF10: 0,
				packetsSentOnSF11: 0,
				packetsSentOnSF12: 21,
				totalSentPackets: 50565,
			},
			fuota: { fuota_address: 9152, fuota_address_raw: '000023C0' },
			reason: 129,
			targetTemperature: 27,
			sensorTemperature: 23.588263633251334,
			relativeHumidity: 28.90625,
			motorRange: 526,
			motorPosition: 526,
			batteryVoltage: 3.5,
			openWindow: false,
			highMotorConsumption: false,
			lowMotorConsumption: false,
			brokenSensor: false,
			childLock: false,
			calibrationFailed: false,
			attachedBackplate: true,
			perceiveAsOnline: true,
			antiFreezeProtection: false,
			d2dCommunicationReliable: false,
			batteryTooLow: false,
			valveOpenness: 0,
			targetTemperatureFloat: '27.00',
		})
	})

	test('GetD2dNotificationDeviceAppKey response decodes the 16-byte AppKey', () => {
		expect(uplinkPayloadParser('70112233445566778899AABBCCDDEEFF00', DeviceType.Vicki)).toStrictEqual({
			d2dNotificationDeviceAppKey: '112233445566778899AABBCCDDEEFF00',
		})
	})

	test('HT-sensor D2D temperature uplink (0x72) decodes as htSensorTemperature', () => {
		expect(uplinkPayloadParser('7200F1', DeviceType.Vicki)).toStrictEqual({
			htSensorTemperature: 24.1,
		})
	})

	test('crystal oscillator error (0xa6) takes no argument and keeps the trailing keepalive intact', () => {
		expect(uplinkPayloadParser('a68116b09b181822e030', DeviceType.Vicki)).toStrictEqual({
			crystalOscillatorError: true,
			reason: 129,
			targetTemperature: 22,
			sensorTemperature: 26.058854775123265,
			relativeHumidity: 60.546875,
			motorRange: 536,
			motorPosition: 536,
			batteryVoltage: 3.4000000000000004,
			openWindow: false,
			highMotorConsumption: false,
			lowMotorConsumption: false,
			brokenSensor: false,
			childLock: false,
			calibrationFailed: false,
			attachedBackplate: true,
			perceiveAsOnline: true,
			antiFreezeProtection: false,
			d2dCommunicationReliable: false,
			batteryTooLow: false,
			targetTemperatureFloat: '22.00',
			valveOpenness: 0,
		})
	})

	test('crystal oscillator error (0xa6) alone', () => {
		expect(uplinkPayloadParser('a6', DeviceType.Vicki)).toStrictEqual({
			crystalOscillatorError: true,
		})
	})

	test('keepalive with d2dCommunicationReliable bit set (byte 8 bit 2)', () => {
		// byte 8 = 0x34 = 0b00110100 → bit 2 = 1 → d2dCommunicationReliable: true
		expect(uplinkPayloadParser('811BAF4BAB2A129034', DeviceType.Vicki)).toStrictEqual({
			reason: 129,
			targetTemperature: 27,
			sensorTemperature: 25.88238397927527,
			relativeHumidity: 29.296875,
			motorRange: 554,
			motorPosition: 427,
			batteryVoltage: 2.9,
			openWindow: false,
			highMotorConsumption: false,
			lowMotorConsumption: false,
			brokenSensor: false,
			childLock: false,
			calibrationFailed: false,
			attachedBackplate: true,
			perceiveAsOnline: true,
			antiFreezeProtection: false,
			d2dCommunicationReliable: true,
			batteryTooLow: false,
			targetTemperatureFloat: '27.00',
			valveOpenness: 23,
		})
	})

	test('keepalive with batteryTooLow bit set (byte 8 bit 1)', () => {
		// byte 8 = 0x32 = 0b00110010 → bit 1 = 1 → batteryTooLow: true
		expect(uplinkPayloadParser('811BAF4BAB2A129032', DeviceType.Vicki)).toStrictEqual({
			reason: 129,
			targetTemperature: 27,
			sensorTemperature: 25.88238397927527,
			relativeHumidity: 29.296875,
			motorRange: 554,
			motorPosition: 427,
			batteryVoltage: 2.9,
			openWindow: false,
			highMotorConsumption: false,
			lowMotorConsumption: false,
			brokenSensor: false,
			childLock: false,
			calibrationFailed: false,
			attachedBackplate: true,
			perceiveAsOnline: true,
			antiFreezeProtection: false,
			d2dCommunicationReliable: false,
			batteryTooLow: true,
			targetTemperatureFloat: '27.00',
			valveOpenness: 23,
		})
	})

	test('internal algo params response (0x16) consumes 3 bytes and keeps the trailing keepalive intact', () => {
		const keepalive = {
			reason: 129,
			targetTemperature: 27,
			sensorTemperature: 25.88238397927527,
			relativeHumidity: 29.296875,
			motorRange: 554,
			motorPosition: 427,
			batteryVoltage: 2.9,
			openWindow: false,
			highMotorConsumption: false,
			lowMotorConsumption: false,
			brokenSensor: false,
			childLock: false,
			calibrationFailed: false,
			attachedBackplate: true,
			perceiveAsOnline: true,
			antiFreezeProtection: false,
			d2dCommunicationReliable: false,
			batteryTooLow: false,
			targetTemperatureFloat: '27.00',
			valveOpenness: 23,
		}
		// docs example response 0x16141111: Talg = 20 min, Pfirst/last = 17, Pnext = 17
		expect(uplinkPayloadParser('16141111811BAF4BAB2A129030', DeviceType.Vicki)).toStrictEqual({
			internalAlgoParams: { period: 20, pFirstLast: 17, pNext: 17 },
			...keepalive,
		})
		// pNext = 0x80 must not be read as a command id
		expect(uplinkPayloadParser('16004080811BAF4BAB2A129030', DeviceType.Vicki)).toStrictEqual({
			internalAlgoParams: { period: 0, pFirstLast: 64, pNext: 128 },
			...keepalive,
		})
	})
})

describe('HT payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('0102754BE90400', DeviceType.HTSensor)).toStrictEqual({
			sensorTemperature: 22.9,
			relativeHumidity: 29.3,
			batteryVoltage: 3.46,
			extThermistorTemperature: 0,
			thermistorProperlyConnected: false,
		})
	})

	test('keepalive with response of commands', () => {
		expect(uplinkPayloadParser('04201512050102764DE90400', DeviceType.HTSensor)).toStrictEqual({
			deviceVersions: { hardware: 20, software: 15 },
			keepAliveTime: 5,
			sensorTemperature: 23,
			relativeHumidity: 30.08,
			batteryVoltage: 3.46,
			extThermistorTemperature: 0,
			thermistorProperlyConnected: false,
		})
	})

	test('keepalive with response of commands compensations', () => {
		expect(uplinkPayloadParser('34010332010304201512050102764DE90400', DeviceType.HTSensor)).toStrictEqual({
			deviceVersions: { hardware: 20, software: 15 },
			temperatureCompensation: { negativeCompensation: true, compensation: 0.3 },
			humidityCompensation: { negativeCompensation: true, compensation: 3 },
			keepAliveTime: 5,
			sensorTemperature: 23,
			relativeHumidity: 30.08,
			batteryVoltage: 3.46,
			extThermistorTemperature: 0,
			thermistorProperlyConnected: false,
		})
	})

	test('keepalive with undefined response of command', () => {
		expect(uplinkPayloadParser('042015990312050102764DE90400', DeviceType.HTSensor)).toStrictEqual({
			deviceVersions: { hardware: 20, software: 15 },
			sensorTemperature: 23,
			relativeHumidity: 30.08,
			batteryVoltage: 3.46,
			extThermistorTemperature: 0,
			thermistorProperlyConnected: false,
		})
	})

	test('GetD2dCommunicationState response (enabled)', () => {
		expect(uplinkPayloadParser('AA01', DeviceType.HTSensor)).toStrictEqual({
			d2dCommunicationState: true,
		})
	})

	test('GetD2dCommunicationState response (disabled)', () => {
		expect(uplinkPayloadParser('AA00', DeviceType.HTSensor)).toStrictEqual({
			d2dCommunicationState: false,
		})
	})

	test('GetD2dCommunicationPeriod response decodes period in minutes', () => {
		expect(uplinkPayloadParser('AC08', DeviceType.HTSensor)).toStrictEqual({
			d2dCommunicationPeriod: 8,
		})
	})
})

describe('CO2 payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('0102A7027E53E4', DeviceType.CO2Sensor)).toStrictEqual({
			CO2: 679,
			temperature: 23.8,
			humidity: 32.42,
			voltage: 3.42,
		})
	})

	test('keepalive with response of commands', () => {
		expect(uplinkPayloadParser('04202312040102A7027E53E4', DeviceType.CO2Sensor)).toStrictEqual({
			CO2: 679,
			temperature: 23.8,
			humidity: 32.42,
			voltage: 3.42,
			deviceVersions: { hardware: 20, software: 23 },
			keepAliveTime: 4,
		})
	})

	test('keepalive with undefined response of command', () => {
		expect(uplinkPayloadParser('042023990312040102A7027E53E4', DeviceType.CO2Sensor)).toStrictEqual({
			CO2: 679,
			temperature: 23.8,
			humidity: 32.42,
			voltage: 3.42,
			deviceVersions: { hardware: 20, software: 23 },
		})
	})
})

describe('Open/Close payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('01C2009600000101', DeviceType.OpenCloseSensor)).toStrictEqual({
			event: 'keepalive',
			status: 1,
			counter: 1,
			batteryVoltage: 3.15,
			thermistorProperlyConnected: true,
			sensorTemperature: 15,
		})
	})

	test('keepalive with response of commands', () => {
		expect(uplinkPayloadParser('041310120F01C2009600000101', DeviceType.OpenCloseSensor)).toStrictEqual({
			event: 'keepalive',
			status: 1,
			counter: 1,
			batteryVoltage: 3.15,
			thermistorProperlyConnected: true,
			sensorTemperature: 15,
			deviceVersions: { hardware: 13, software: 10 },
			keepAliveTime: 15,
		})
	})

	test('reed switch with response of commands', () => {
		expect(uplinkPayloadParser('04131212F019781B001D02181F0020E200D700000100', DeviceType.OpenCloseSensor)).toStrictEqual(
			{
				deviceVersions: { hardware: 13, software: 12 },
				keepAliveTime: 240,
				joinRetryPeriod: 10,
				uplinkType: '00',
				watchDogParams: { wdpC: 2, wdpUc: 24 },
				notificationBlindTime: 0,
				event: 'reed switch',
				status: 0,
				counter: 1,
				batteryVoltage: 3.41,
				thermistorProperlyConnected: true,
				sensorTemperature: 21.5,
			},
		)
	})

	test('keepalive with undefined response of command', () => {
		expect(uplinkPayloadParser('0413109902120F01C2009600000101', DeviceType.OpenCloseSensor)).toStrictEqual({
			event: 'keepalive',
			status: 1,
			counter: 1,
			batteryVoltage: 3.15,
			thermistorProperlyConnected: true,
			sensorTemperature: 15,
			deviceVersions: { hardware: 13, software: 10 },
		})
	})
	test('keepalive with response of commands all', () => {
		expect(
			uplinkPayloadParser('04131212f019781b011d02181f0020f101160000050001f1011600000500', DeviceType.OpenCloseSensor),
		).toStrictEqual({
			event: 'keepalive',
			status: 0,
			counter: 5,
			batteryVoltage: 3.53,
			thermistorProperlyConnected: true,
			sensorTemperature: 27.8,
			deviceVersions: { hardware: 13, software: 12 },
			keepAliveTime: 240,
			joinRetryPeriod: 10,
			uplinkType: '01',
			watchDogParams: { wdpC: 2, wdpUc: 24 },
			notificationBlindTime: 0,
		})
	})
	test('keepalive with negative temperature flag (byte 2 bit 3)', () => {
		expect(uplinkPayloadParser('01AB08321B5CAE01', DeviceType.OpenCloseSensor)).toStrictEqual({
			event: 'keepalive',
			status: 1,
			counter: 1793198,
			batteryVoltage: 2.97,
			thermistorProperlyConnected: true,
			sensorTemperature: -5,
		})
	})
	test('status only uses bit 0 of byte 7 (bits 7:1 are reserved)', () => {
		expect(uplinkPayloadParser('01AB00D91B5CAEFF', DeviceType.OpenCloseSensor)).toStrictEqual({
			event: 'keepalive',
			status: 1,
			counter: 1793198,
			batteryVoltage: 2.97,
			thermistorProperlyConnected: true,
			sensorTemperature: 21.7,
		})
	})
	test('push button event (0x21) with response of commands', () => {
		expect(uplinkPayloadParser('120A21AB00D91B5CAE01', DeviceType.OpenCloseSensor)).toStrictEqual({
			keepAliveTime: 10,
			event: 'push button',
			status: 1,
			counter: 1793198,
			batteryVoltage: 2.97,
			thermistorProperlyConnected: true,
			sensorTemperature: 21.7,
		})
	})
})

describe('Wireless Thermostat payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('81027f880db4011d00000000', DeviceType.WirelessThermostat)).toStrictEqual({
			targetTemperature: 28.5,
			sensorTemperature: 23.9,
			relativeHumidity: 53.13,
			batteryVoltage: 3.51,
			powerSourceStatus: 0,
			lux: 0,
			pir: false,
		})
	})

	test('keepalive with response of commands', () => {
		expect(uplinkPayloadParser('120A04271481027f880db4011d00000000', DeviceType.WirelessThermostat)).toStrictEqual({
			targetTemperature: 28.5,
			sensorTemperature: 23.9,
			relativeHumidity: 53.13,
			batteryVoltage: 3.51,
			powerSourceStatus: 0,
			lux: 0,
			pir: false,
			deviceVersions: { hardware: 27, software: 14 },
			keepAliveTime: 10,
		})
	})

	test('keepalive with undefined response of command', () => {
		expect(uplinkPayloadParser('120A990204271481027f880db4011d00000000', DeviceType.WirelessThermostat)).toStrictEqual({
			targetTemperature: 28.5,
			sensorTemperature: 23.9,
			relativeHumidity: 53.13,
			batteryVoltage: 3.51,
			powerSourceStatus: 0,
			lux: 0,
			pir: false,
			keepAliveTime: 10,
		})
	})
})

describe('FCT payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('01026A4C00DC0100070001', DeviceType.FanCoilThermostat)).toStrictEqual({
			sensorTemperature: 21.8,
			relativeHumidity: 29.69,
			targetTemperature: 22,
			operationalMode: 1,
			displayedFanSpeed: 0,
			actualFanSpeed: 7,
			valveStatus: 0,
			deviceStatus: 1,
		})
	})

	test('keepalive with response of commands', () => {
		expect(
			uplinkPayloadParser('120A041212771018141D171018141D01026A4C00DC0100070001', DeviceType.FanCoilThermostat),
		).toStrictEqual({
			sensorTemperature: 21.8,
			relativeHumidity: 29.69,
			targetTemperature: 22,
			operationalMode: 1,
			displayedFanSpeed: 0,
			actualFanSpeed: 7,
			valveStatus: 0,
			deviceStatus: 1,
			deviceVersions: { hardware: 12, software: 12 },
			keepAliveTime: 10,
			heatingCoolingTargetTempRanges: { heatingTempMin: 16, heatingTempMax: 24, coolingTempMin: 20, coolingTempMax: 29 },
			heatingCoolingTargetTempRangesUnoccupied: {
				heatingTempMin: 16,
				heatingTempMax: 24,
				coolingTempMin: 20,
				coolingTempMax: 29,
			},
		})
	})

	test('keepalive with undefined response of command', () => {
		expect(uplinkPayloadParser('120A990204121201026A4C00DC0100070001', DeviceType.FanCoilThermostat)).toStrictEqual({
			sensorTemperature: 21.8,
			relativeHumidity: 29.69,
			targetTemperature: 22,
			operationalMode: 1,
			displayedFanSpeed: 0,
			actualFanSpeed: 7,
			valveStatus: 0,
			deviceStatus: 1,
			keepAliveTime: 10,
		})
	})

	test('GetFctOperationalMode response decodes fctOperationalMode', () => {
		expect(uplinkPayloadParser('5302', DeviceType.FanCoilThermostat)).toStrictEqual({
			fctOperationalMode: 2,
		})
	})

	test('GetTargetTemperature response decodes 2 bytes at 0.1C resolution (doc example 0x2F0102)', () => {
		expect(uplinkPayloadParser('2F0102', DeviceType.FanCoilThermostat)).toStrictEqual({
			targetTemperature: 25.8,
		})
	})

	test('GetDeviceStatus response decodes deviceStatus (doc example 0x6701)', () => {
		expect(uplinkPayloadParser('6701', DeviceType.FanCoilThermostat)).toStrictEqual({
			deviceStatus: 1,
		})
	})

	test('GetDisplayColorMode response decodes displayColorMode (doc example 0x7F01)', () => {
		expect(uplinkPayloadParser('7F01', DeviceType.FanCoilThermostat)).toStrictEqual({
			displayColorMode: 1,
		})
	})

	test('2-byte target temperature answer keeps the following commands in sync', () => {
		expect(uplinkPayloadParser('2F01027F0167015302', DeviceType.FanCoilThermostat)).toStrictEqual({
			targetTemperature: 25.8,
			displayColorMode: 1,
			deviceStatus: 1,
			fctOperationalMode: 2,
		})
	})

	const fctKeepalive = {
		sensorTemperature: 21.8,
		relativeHumidity: 29.69,
		targetTemperature: 22,
		operationalMode: 1,
		displayedFanSpeed: 0,
		actualFanSpeed: 7,
		valveStatus: 0,
		deviceStatus: 1,
	}

	// A manual-change notification carries the NEW value, so it also sets the matching state key
	// (applied after the keepalive, so it wins where the two differ).
	test('fw 2.6 manual power change (doc example 0x2001) with keepalive', () => {
		expect(uplinkPayloadParser('200101026A4C00DC0100070001', DeviceType.FanCoilThermostat)).toStrictEqual({
			manualDeviceStatusUpdate: 1,
			...fctKeepalive,
			deviceStatus: 1,
		})
	})

	test('fw 2.6 manual power off without keepalive also sets deviceStatus', () => {
		expect(uplinkPayloadParser('2000', DeviceType.FanCoilThermostat)).toStrictEqual({
			manualDeviceStatusUpdate: 0,
			deviceStatus: 0,
		})
	})

	test('fw 2.6 manual power off wins over the keepalive deviceStatus', () => {
		expect(uplinkPayloadParser('200001026A4C00DC0100070001', DeviceType.FanCoilThermostat)).toStrictEqual({
			manualDeviceStatusUpdate: 0,
			...fctKeepalive,
			deviceStatus: 0,
		})
	})

	test('fw 2.6 manual operation mode change (doc example 0x2101) with keepalive', () => {
		expect(uplinkPayloadParser('210201026A4C00DC0100070001', DeviceType.FanCoilThermostat)).toStrictEqual({
			manualOperationalModeUpdate: 2,
			...fctKeepalive,
			operationalMode: 2,
		})
	})

	test('fw 2.6 manual fan speed change (doc example 0x2202) sets fanSpeed and displayedFanSpeed', () => {
		expect(uplinkPayloadParser('220201026A4C00DC0100070001', DeviceType.FanCoilThermostat)).toStrictEqual({
			manualFanSpeedUpdate: 2,
			...fctKeepalive,
			fanSpeed: 2,
			displayedFanSpeed: 2,
		})
	})

	test('manual target temperature (0x30) sets targetTemperature', () => {
		expect(uplinkPayloadParser('300102', DeviceType.FanCoilThermostat)).toStrictEqual({
			manualTargetTemperatureUpdate: 25.8,
			targetTemperature: 25.8,
		})
	})

	test('fw 2.6 several manual changes in one uplink stay in sync and all update state', () => {
		expect(uplinkPayloadParser('2001210222063000FA01026A4C00DC0100070001', DeviceType.FanCoilThermostat)).toStrictEqual({
			manualDeviceStatusUpdate: 1,
			manualOperationalModeUpdate: 2,
			manualFanSpeedUpdate: 6,
			manualTargetTemperatureUpdate: 25,
			...fctKeepalive,
			deviceStatus: 1,
			operationalMode: 2,
			fanSpeed: 6,
			displayedFanSpeed: 6,
			targetTemperature: 25,
		})
	})

	test('display color mode response with appended keepalive', () => {
		expect(uplinkPayloadParser('7F0101026A4C00DC0100070001', DeviceType.FanCoilThermostat)).toStrictEqual({
			displayColorMode: 1,
			sensorTemperature: 21.8,
			relativeHumidity: 29.69,
			targetTemperature: 22,
			operationalMode: 1,
			displayedFanSpeed: 0,
			actualFanSpeed: 7,
			valveStatus: 0,
			deviceStatus: 1,
		})
	})
})

describe('CO2 Display payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('0102784f0c04a510004d00', DeviceType.CO2Display)).toStrictEqual({
			CO2: 677,
			sensorTemperature: 23.2,
			relativeHumidity: 30.86,
			batteryVoltage: 3.08,
			powerSourceStatus: 0,
			lux: 77,
			pir: false,
		})
	})

	test('keepalive with response of commands', () => {
		expect(uplinkPayloadParser('120A0426100102784f0c04a510004d00', DeviceType.CO2Display)).toStrictEqual({
			CO2: 677,
			sensorTemperature: 23.2,
			relativeHumidity: 30.86,
			batteryVoltage: 3.08,
			powerSourceStatus: 0,
			lux: 77,
			pir: false,
			deviceVersions: { hardware: 26, software: 10 },
			keepAliveTime: 10,
		})
	})

	test('keepalive with undefined response of command', () => {
		expect(uplinkPayloadParser('120A99010426100102784f0c04a510004d00', DeviceType.CO2Display)).toStrictEqual({
			CO2: 677,
			sensorTemperature: 23.2,
			relativeHumidity: 30.86,
			batteryVoltage: 3.08,
			powerSourceStatus: 0,
			lux: 77,
			pir: false,
			keepAliveTime: 10,
		})
	})
})

describe('CO2 Display Lite payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('01026e320c1eb908012c', DeviceType.CO2DisplayLite)).toStrictEqual({
			CO2: 441,
			sensorTemperature: 22.2,
			relativeHumidity: 19.53,
			batteryVoltage: 3.1,
			powerSourceStatus: 0,
			lux: 300,
		})
	})

	test('keepalive with response of commands', () => {
		expect(uplinkPayloadParser('120F0412102F0101026e320c1eb908012c', DeviceType.CO2DisplayLite)).toStrictEqual({
			CO2: 441,
			sensorTemperature: 22.2,
			relativeHumidity: 19.53,
			batteryVoltage: 3.1,
			powerSourceStatus: 0,
			lux: 300,
			deviceVersions: { hardware: 12, software: 10 },
			keepAliveTime: 15,
			uplinkSendingOnButtonPress: 1,
		})
	})

	test('keepalive with undefined response of command', () => {
		expect(uplinkPayloadParser('120F990304121001026e320c1eb908012c', DeviceType.CO2DisplayLite)).toStrictEqual({
			CO2: 441,
			sensorTemperature: 22.2,
			relativeHumidity: 19.53,
			batteryVoltage: 3.1,
			powerSourceStatus: 0,
			lux: 300,
			keepAliveTime: 15,
		})
	})
})

describe('HT Display Lite payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('01027a9d00280d1800', DeviceType.HTDisplayLite)).toStrictEqual({
			sensorTemperature: 23.4,
			relativeHumidity: 61.33,
			batteryVoltage: 3.35,
			powerSourceStatus: 0,
			lux: 40,
		})
	})

	test('keepalive with response of commands', () => {
		expect(uplinkPayloadParser('120F04121001027a9d00280d1800', DeviceType.HTDisplayLite)).toStrictEqual({
			sensorTemperature: 23.4,
			relativeHumidity: 61.33,
			batteryVoltage: 3.35,
			powerSourceStatus: 0,
			lux: 40,
			deviceVersions: { hardware: 12, software: 10 },
			keepAliveTime: 15,
		})
	})

	test('keepalive with undefined response of command', () => {
		expect(uplinkPayloadParser('120F990304121001027a9d00280d1800', DeviceType.HTDisplayLite)).toStrictEqual({
			sensorTemperature: 23.4,
			relativeHumidity: 61.33,
			batteryVoltage: 3.35,
			powerSourceStatus: 0,
			lux: 40,
			keepAliveTime: 15,
		})
	})
})

describe('Button payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('01b000d200', DeviceType.MCButton)).toStrictEqual({
			sensorTemperature: 21,
			batteryVoltage: 3,
			pressEvent: '00',
			thermistorProperlyConnected: true,
		})
	})

	test('keepalive with response of commands', () => {
		expect(uplinkPayloadParser('120204121101b000d200', DeviceType.MCButton)).toStrictEqual({
			sensorTemperature: 21,
			batteryVoltage: 3,
			pressEvent: '00',
			thermistorProperlyConnected: true,
			deviceVersions: { hardware: 12, software: 11 },
			keepAliveTime: 2,
		})
	})

	test('keepalive with response of commands + single press counter', () => {
		expect(uplinkPayloadParser('B10001AA120204121101b000d200', DeviceType.MCButton)).toStrictEqual({
			sensorTemperature: 21,
			batteryVoltage: 3,
			pressEvent: '00',
			thermistorProperlyConnected: true,
			deviceVersions: { hardware: 12, software: 11 },
			keepAliveTime: 2,
			singlePressEventCounter: 426,
		})
	})

	test('keepalive with undefined response of command', () => {
		expect(uplinkPayloadParser('1202990204121101b000d200', DeviceType.MCButton)).toStrictEqual({
			sensorTemperature: 21,
			batteryVoltage: 3,
			pressEvent: '00',
			thermistorProperlyConnected: true,
			keepAliveTime: 2,
		})
	})
})

describe('T-Valve payload decoder', () => {
	test('short keepalive', () => {
		expect(uplinkPayloadParser('2c40', DeviceType.TValve)).toStrictEqual({
			reason: 'keepalive',
			waterTemp: 22,
			valveState: false,
			ambientTemp: 22,
		})
	})
	test('long keepalive', () => {
		expect(uplinkPayloadParser('646304089f', DeviceType.TValve)).toStrictEqual({
			reason: 'controlButtonPressed',
			batteryTooLow: false,
			boxTamper: false,
			floodDetectionWireState: true,
			flood: false,
			magnet: false,
			alarmValidated: false,
			manualOpenIndicator: true,
			manualCloseIndicator: true,
			closeTime: 4,
			openTime: 8,
			deviceVersions: {
				hardware: 0,
				software: 3,
			},
			openCloseTime: {
				closingTime: 4,
				openingTime: 8,
			},
			manualControl: {
				enableClose: true,
				enableOpen: true,
			},
			battery: 2.872,
		})
	})
	test('long keepalive with dangerous low battery bit set (fw >= 1.7, byte 0 bit 4)', () => {
		// byte 0 = 0x74 = 0b01110100 → reason 011, bit 4 = 1 → batteryTooLow: true
		expect(uplinkPayloadParser('746304089f', DeviceType.TValve)).toStrictEqual({
			reason: 'controlButtonPressed',
			batteryTooLow: true,
			boxTamper: false,
			floodDetectionWireState: true,
			flood: false,
			magnet: false,
			alarmValidated: false,
			manualOpenIndicator: true,
			manualCloseIndicator: true,
			closeTime: 4,
			openTime: 8,
			deviceVersions: { hardware: 0, software: 3 },
			openCloseTime: { closingTime: 4, openingTime: 8 },
			manualControl: { enableClose: true, enableOpen: true },
			battery: 2.872,
		})
	})
	test('long keepalive with batteryTooLow and appended working voltage response at the fw 1.7 floor (0x1C)', () => {
		expect(uplinkPayloadParser('10620000A4111C', DeviceType.TValve)).toStrictEqual({
			reason: 'keepalive',
			batteryTooLow: true,
			boxTamper: false,
			floodDetectionWireState: false,
			flood: false,
			magnet: false,
			alarmValidated: false,
			manualOpenIndicator: true,
			manualCloseIndicator: true,
			closeTime: 0,
			openTime: 0,
			deviceVersions: { hardware: 0, software: 2 },
			openCloseTime: { closingTime: 0, openingTime: 0 },
			manualControl: { enableClose: true, enableOpen: true },
			battery: 2.912,
			workingVoltage: 1824,
		})
	})
})

describe('T-Flood payload decoder', () => {
	test('short keepalive', () => {
		expect(uplinkPayloadParser('08be10', DeviceType.TFlood)).toStrictEqual({
			reason: 'keepalive',
			boxTamper: true,
			flood: false,
			battery: 3.04,
			temperature: 16,
		})
	})
	test('long keepalive', () => {
		expect(uplinkPayloadParser('88BE14', DeviceType.TFlood)).toStrictEqual({
			reason: 'fraudDetected',
			boxTamper: true,
			flood: false,
			battery: 3.04,
			temperature: 20,
		})
	})
	test('command responses do not parse the keepalive header (0x0a) as a command', () => {
		expect(uplinkPayloadParser('090114010abe10', DeviceType.TFlood)).toStrictEqual({
			floodEventSendTime: 1,
			floodEventUplinkType: 1,
			reason: 'keepalive',
			boxTamper: true,
			flood: true,
			battery: 3.04,
			temperature: 16,
		})
	})
	test('command responses do not parse the keepalive header (0x4a) as anti-freeze params', () => {
		expect(uplinkPayloadParser('0603070215090112000a14014abe0f', DeviceType.TFlood)).toStrictEqual({
			alarmDuration: 3,
			deviceVersions: { hardware: 2, software: 15 },
			floodEventSendTime: 1,
			keepAliveTime: 10,
			floodEventUplinkType: 1,
			reason: 'floodDetected',
			boxTamper: true,
			flood: true,
			battery: 3.04,
			temperature: 15,
		})
	})
	test('command response with docs keepalive 0x42C21A', () => {
		expect(uplinkPayloadParser('090242c21a', DeviceType.TFlood)).toStrictEqual({
			floodEventSendTime: 2,
			reason: 'floodDetected',
			boxTamper: false,
			flood: true,
			battery: 3.104,
			temperature: 26,
		})
	})
	test('command response does not leak the internal decodeKeepalive flag', () => {
		expect(uplinkPayloadParser('1B0000be10', DeviceType.TFlood)).toStrictEqual({
			uplinkType: '00',
			reason: 'keepalive',
			boxTamper: false,
			flood: false,
			battery: 3.04,
			temperature: 16,
		})
	})
	test('0x01 read device parameters reply (docs example 0x42C21A15)', () => {
		expect(uplinkPayloadParser('42C21A15', DeviceType.TFlood)).toStrictEqual({
			reason: 'floodDetected',
			boxTamper: false,
			flood: true,
			battery: 3.104,
			temperature: 26,
			deviceVersions: { software: 15 },
		})
	})
	test('0x01 reply is not decoded as a command plus a shifted keepalive', () => {
		expect(uplinkPayloadParser('00BE1817', DeviceType.TFlood)).toStrictEqual({
			reason: 'keepalive',
			boxTamper: false,
			flood: false,
			battery: 3.04,
			temperature: 24,
			deviceVersions: { software: 17 },
		})
	})
	test('keepalive temperature sign bit (fw >= 1.5)', () => {
		expect(uplinkPayloadParser('00BE85', DeviceType.TFlood)).toStrictEqual({
			reason: 'keepalive',
			boxTamper: false,
			flood: false,
			battery: 3.04,
			temperature: -5,
		})
	})
	test('command response with a negative keepalive temperature', () => {
		expect(uplinkPayloadParser('060600BE85', DeviceType.TFlood)).toStrictEqual({
			alarmDuration: 6,
			reason: 'keepalive',
			boxTamper: false,
			flood: false,
			battery: 3.04,
			temperature: -5,
		})
	})
})

describe('ASPM payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('011C034A241805D9E7195201', DeviceType.Relay16)).toStrictEqual({
			internalTemperature: 28,
			energy: 55190.552,
			power: 1497,
			acVoltage: 231,
			acCurrent: 6482,
			relayState: true,
		})
	})
	test('keepalive with response of commands', () => {
		expect(uplinkPayloadParser('54015C015A01011C034A241805D9E7195201', DeviceType.Relay16)).toStrictEqual({
			internalTemperature: 28,
			energy: 55190.552,
			power: 1497,
			acVoltage: 231,
			acCurrent: 6482,
			relayState: true,
			ledIndicationMode: 1,
			afterOverheatingProtectionRecovery: 1,
			relayStateChangeReason: 1,
		})
	})
	test('keepalive with response of new commands', () => {
		expect(uplinkPayloadParser('560000FF58000001011C034A241805D9E7195201', DeviceType.Relay16)).toStrictEqual({
			internalTemperature: 28,
			energy: 55190.552,
			power: 1497,
			acVoltage: 231,
			acCurrent: 6482,
			relayState: true,
			relayTimerInSeconds: { state: 0, time: 1 },
			relayTimerInMilliseconds: { state: 0, time: 255 },
		})
	})
	test('all settings (relay)', () => {
		expect(
			uplinkPayloadParser(
				'041312120A19781B001D02181F5F46210113FA2310250E605F00011C034A241805D9E7195201',
				DeviceType.Relay16,
			),
		).toStrictEqual({
			deviceVersions: { hardware: 13, software: 12 },
			keepAliveTime: 10,
			joinRetryPeriod: 10,
			uplinkType: '00',
			watchDogParams: { wdpC: 2, wdpUc: 24 },
			overheatingThresholds: { trigger: 95, recovery: 70 },
			overvoltageThresholds: { trigger: 275, recovery: 250 },
			overcurrentThreshold: 16,
			overpowerThreshold: 3680,
			relayRecoveryState: 0,
			internalTemperature: 28,
			energy: 55190.552,
			power: 1497,
			acVoltage: 231,
			acCurrent: 6482,
			relayState: true,
		})
	})
	test('overcurrent/overpower recovery temperatures use the sign bit (fw >= 1.3)', () => {
		expect(uplinkPayloadParser('72827385011C034A241805D9E7195201', DeviceType.Relay16)).toStrictEqual({
			overcurrentRecoveryTemp: -2,
			overpowerRecoveryTemp: -5,
			internalTemperature: 28,
			energy: 55190.552,
			power: 1497,
			acVoltage: 231,
			acCurrent: 6482,
			relayState: true,
		})
		expect(uplinkPayloadParser('723E011C034A241805D9E7195201', DeviceType.Relay16)).toMatchObject({
			overcurrentRecoveryTemp: 62,
		})
	})
})

describe('ADS payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('011E00', DeviceType.Relay16Dry)).toStrictEqual({
			internalTemperature: 30,
			relayState: false,
		})
	})
	test('keepalive with response of commands', () => {
		expect(uplinkPayloadParser('560000FF5800000154015C015A01011E00', DeviceType.Relay16Dry)).toStrictEqual({
			internalTemperature: 30,
			relayState: false,
			ledIndicationMode: 1,
			afterOverheatingProtectionRecovery: 1,
			relayStateChangeReason: 1,
			relayTimerInSeconds: { state: 0, time: 1 },
			relayTimerInMilliseconds: { state: 0, time: 255 },
		})
	})
	test('all settings (relay dry)', () => {
		expect(uplinkPayloadParser('041010120A19781B001D02181F5F465F00011E00', DeviceType.Relay16Dry)).toStrictEqual({
			deviceVersions: { hardware: 10, software: 10 },
			keepAliveTime: 10,
			joinRetryPeriod: 10,
			uplinkType: '00',
			watchDogParams: { wdpC: 2, wdpUc: 24 },
			overheatingThresholds: { trigger: 95, recovery: 70 },
			relayRecoveryState: 0,
			internalTemperature: 30,
			relayState: false,
		})
	})
})
describe('Melissa payload decoder', () => {
	// Protocol 1.0 example: 29.0°C, 32.4% RH, IR recording requested + occupied + batteries, 1530 lux, 291 PIR counts, 3408 mV
	const KA_BATTERY = '0102B253E005FA012371'
	const KA_BATTERY_DATA = {
		sensorTemperature: 29,
		relativeHumidity: 32.42,
		isIrCodeRecordingRequested: true,
		occupied: true,
		powerSource: 'battery',
		lorawanClass: 'A',
		lux: 1530,
		luxStatus: 'ok',
		pirTriggerCount: 291,
		batteryVoltage: 3.408,
	}
	// USB powered (class C), nothing flagged, 5280 mV
	const KA_USB = '01027E460000000000E6'
	const KA_USB_DATA = {
		sensorTemperature: 23.8,
		relativeHumidity: 27.34,
		isIrCodeRecordingRequested: false,
		occupied: false,
		powerSource: 'usb',
		lorawanClass: 'C',
		lux: 0,
		luxStatus: 'ok',
		pirTriggerCount: 0,
		batteryVoltage: 5.28,
	}

	test('keep-alive (protocol 1.0 example, batteries / class A)', () => {
		expect(uplinkPayloadParser(KA_BATTERY, DeviceType.MelissaLorawan)).toStrictEqual(KA_BATTERY_DATA)
	})
	test('keep-alive on USB power / class C', () => {
		expect(uplinkPayloadParser(KA_USB, DeviceType.MelissaLorawan)).toStrictEqual(KA_USB_DATA)
	})
	test('status byte bits decode independently', () => {
		expect(uplinkPayloadParser('01027E46400000000000E6', DeviceType.MelissaLorawan)).toMatchObject({
			isIrCodeRecordingRequested: false,
			occupied: true,
			powerSource: 'usb',
			lorawanClass: 'C',
		})
		expect(uplinkPayloadParser('01027E46A00000000000E6', DeviceType.MelissaLorawan)).toMatchObject({
			isIrCodeRecordingRequested: true,
			occupied: false,
			powerSource: 'battery',
			lorawanClass: 'A',
		})
	})

	test('light sensor disabled (0xFFFF) -> lux 0 + luxStatus disabled, not 65535', () => {
		expect(uplinkPayloadParser('01027E4600FFFF0000E6', DeviceType.MelissaLorawan)).toMatchObject({
			lux: 0,
			luxStatus: 'disabled',
		})
	})
	test('light sensor error (0xFFFB-0xFFFE) -> lux 0 + luxStatus sensor_error', () => {
		for (const raw of ['FFFB', 'FFFE']) {
			expect(uplinkPayloadParser(`01027E4600${raw}0000E6`, DeviceType.MelissaLorawan)).toMatchObject({
				lux: 0,
				luxStatus: 'sensor_error',
			})
		}
	})
	test('highest valid lux reading (0xFFFA) is kept', () => {
		expect(uplinkPayloadParser('01027E4600FFFA0000E6', DeviceType.MelissaLorawan)).toMatchObject({
			lux: 65530,
			luxStatus: 'ok',
		})
	})

	/* ------------------------------ IR workflow responses ------------------------------ */

	test('buffer offset response (0x06) with keep-alive (protocol 1.4 flow)', () => {
		expect(uplinkPayloadParser('06002F' + KA_BATTERY, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_BATTERY_DATA,
			preloadedCode: { codeAddress: 47, codeAddressRaw: '002F' },
		})
	})
	test('buffer offset response (0x06) without keep-alive', () => {
		expect(uplinkPayloadParser('060038', DeviceType.MelissaLorawan)).toStrictEqual({
			preloadedCode: { codeAddress: 56, codeAddressRaw: '0038' },
		})
	})
	test('recorded IR code status (0x0A) with keep-alive (protocol 1.7 flow)', () => {
		expect(uplinkPayloadParser('0A00460000' + KA_BATTERY, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_BATTERY_DATA,
			recordedIrInfo: { recordedIrCodeSize: 70, bytesAlreadySent: 0 },
		})
	})
	test('recorded IR code status (0x0A) reports bytes already sent as a number', () => {
		expect(uplinkPayloadParser('0a00200020' + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			recordedIrInfo: { recordedIrCodeSize: 32, bytesAlreadySent: 32 },
		})
	})
	test('recorded IR code data (0x0B), first chunk of 47 bytes (protocol 1.7 flow)', () => {
		const chunk = '000408050805080507050805030A04090408040804080409000A0A00070A09040D0400042C0A000406070004300006'
		expect(chunk.length).toBe(47 * 2)
		expect(uplinkPayloadParser('0B310000' + chunk + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			irCodeData: { chunkSize: 47, address: 0, chunkData: chunk },
		})
	})
	test('recorded IR code data (0x0B), second chunk at offset 47 (protocol 1.7 flow)', () => {
		const chunk = '2E0004200004040900051E00054A00044C00080800080A'
		expect(uplinkPayloadParser('0B19002F' + chunk + KA_BATTERY, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_BATTERY_DATA,
			irCodeData: { chunkSize: 23, address: 47, chunkData: chunk },
		})
	})

	/* ------------------------------ Internal memory (0x0C mode 2 / 0x13) ------------------------------ */

	test('stored code emitted notification (0x0F) with keep-alive', () => {
		expect(uplinkPayloadParser('0F' + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			event: 'storedIrCodeEmitted',
		})
	})
	test('stored code emitted notification (0x0F) without keep-alive', () => {
		expect(uplinkPayloadParser('0F', DeviceType.MelissaLorawan)).toStrictEqual({ event: 'storedIrCodeEmitted' })
	})
	// Protocol example: 122 B at position 1, 420 B at position 10, the rest empty
	const STORED_SIZES = '13' + '007A' + '0000'.repeat(8) + '01A4'
	const STORED_SIZES_DATA = [122, 0, 0, 0, 0, 0, 0, 0, 0, 420]
	test('stored code sizes (0x13), protocol example', () => {
		expect(uplinkPayloadParser(STORED_SIZES, DeviceType.MelissaLorawan)).toStrictEqual({
			storedIrCodeSizes: STORED_SIZES_DATA,
		})
	})
	test('stored code sizes (0x13) with keep-alive', () => {
		expect(uplinkPayloadParser(STORED_SIZES + KA_BATTERY, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_BATTERY_DATA,
			storedIrCodeSizes: STORED_SIZES_DATA,
		})
	})

	/* ------------------------------ PIR / light sensor responses (PIR Mini codes) ------------------------------ */

	test('light sensor state response (0x1F)', () => {
		expect(uplinkPayloadParser('1F01' + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			lightSensorState: 1,
		})
	})
	test('PIR sensor state response (0x37)', () => {
		expect(uplinkPayloadParser('3701' + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			pirSensorState: 1,
		})
	})
	test('occupancy timeout response (0x39)', () => {
		expect(uplinkPayloadParser('39000A' + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			occupancyTimeout: 10,
		})
	})
	test('PIR demo mode response (0x3D)', () => {
		expect(uplinkPayloadParser('3D01' + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			pirDemoMode: 1,
		})
	})
	test('PIR operation mode response (0x3F)', () => {
		expect(uplinkPayloadParser('3F02' + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			pirOperationMode: 2,
		})
	})
	test('PIR blind time response (0x42)', () => {
		expect(uplinkPayloadParser('42003C' + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			pirBlindTime: 60,
		})
	})
	test('PIR counter reset flag response (0x44)', () => {
		expect(uplinkPayloadParser('4401' + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			pirCounterResetFlag: 1,
		})
	})
	test('PIR sensitivity response (0x46, Melissa specific code)', () => {
		expect(uplinkPayloadParser('461E' + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			pirSensorSensitivity: 30,
		})
	})

	/* ------------------------------ PIR events ------------------------------ */

	test('occupied event (0x3A) with keep-alive', () => {
		expect(uplinkPayloadParser('3A' + KA_BATTERY, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_BATTERY_DATA,
			event: 'occupied',
		})
	})
	test('unoccupied event (0x3B) with keep-alive', () => {
		expect(uplinkPayloadParser('3B' + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			event: 'unoccupied',
		})
	})
	test('PIR trigger event (0x40) with keep-alive', () => {
		expect(uplinkPayloadParser('40' + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			event: 'pirTrigger',
		})
	})
	test('event without keep-alive', () => {
		expect(uplinkPayloadParser('3A', DeviceType.MelissaLorawan)).toStrictEqual({ event: 'occupied' })
	})

	/* ------------------------------ General and combined responses ------------------------------ */

	test('general responses: device versions (0x04), keep-alive period (0x12), uplink type (0x1B)', () => {
		expect(uplinkPayloadParser('040107' + '120A' + '1B01' + KA_USB, DeviceType.MelissaLorawan)).toStrictEqual({
			...KA_USB_DATA,
			deviceVersions: { hardware: 1, software: 7 },
			keepAliveTime: 10,
			uplinkType: '01',
		})
	})
	test('multiple PIR responses with keep-alive', () => {
		expect(
			uplinkPayloadParser('1F01' + '3701' + '39000A' + '461E' + KA_BATTERY, DeviceType.MelissaLorawan),
		).toStrictEqual({
			...KA_BATTERY_DATA,
			lightSensorState: 1,
			pirSensorState: 1,
			occupancyTimeout: 10,
			pirSensorSensitivity: 30,
		})
	})
})
describe('CO2PirLite payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('8106797EDA4718F1', DeviceType.CO2PirLite)).toStrictEqual({
			occupied: true,
			sensorTemperature: 23.3,
			relativeHumidity: 49.22,
			batteryVoltage: 3.48,
			CO2: 839,
			pirTriggerCount: 241,
		})
	})
	test('keepalive with response of preloaded code', () => {
		expect(uplinkPayloadParser('39003C120A8102797BD95A1800', DeviceType.CO2PirLite)).toStrictEqual({
			occupancyTimeout: 60,
			keepAliveTime: 10,
			occupied: false,
			sensorTemperature: 23.3,
			relativeHumidity: 48.05,
			batteryVoltage: 3.47,
			CO2: 858,
			pirTriggerCount: 0,
		})
	})
})
describe('HTPirLite payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('8102797DE201', DeviceType.HTPirLite)).toStrictEqual({
			occupied: false,
			sensorTemperature: 23.3,
			relativeHumidity: 48.83,
			batteryVoltage: 3.55,
			pirTriggerCount: 1,
		})
	})
	test('keepalive with response of preloaded code', () => {
		expect(uplinkPayloadParser('39003C120A8102797DE201', DeviceType.HTPirLite)).toStrictEqual({
			pirTriggerCount: 1,
			sensorTemperature: 23.3,
			relativeHumidity: 48.83,
			batteryVoltage: 3.55,
			occupied: false,
			keepAliveTime: 10,
			occupancyTimeout: 60,
		})
	})
})
describe('PirMini payload decoder', () => {
	test('simple keepalive(doc)', () => {
		expect(uplinkPayloadParser('0102888002F1C80101AF', DeviceType.PirMini)).toStrictEqual({
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			lux: 753,
			luxStatus: 'ok',
			batteryVoltage: 3.33,
			occupied: true,
			pirTriggerCount: 431,
		})
	})
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('0102809903E1CC010012', DeviceType.PirMini)).toStrictEqual({
			sensorTemperature: 24,
			relativeHumidity: 59.77,
			lux: 993,
			luxStatus: 'ok',
			batteryVoltage: 3.36,
			occupied: true,
			pirTriggerCount: 18,
		})
	})
	test('keepalive with response of preloaded code', () => {
		expect(uplinkPayloadParser('120A0102809903E1CC010012', DeviceType.PirMini)).toStrictEqual({
			keepAliveTime: 10,
			sensorTemperature: 24,
			relativeHumidity: 59.77,
			lux: 993,
			luxStatus: 'ok',
			batteryVoltage: 3.36,
			occupied: true,
			pirTriggerCount: 18,
		})
	})
	test('PIR event room occupied (0x3A) with keepalive', () => {
		expect(uplinkPayloadParser('3A0102809903E1CC010012', DeviceType.PirMini)).toStrictEqual({
			event: 'occupied',
			sensorTemperature: 24,
			relativeHumidity: 59.77,
			lux: 993,
			luxStatus: 'ok',
			batteryVoltage: 3.36,
			occupied: true,
			pirTriggerCount: 18,
		})
	})
	test('PIR event room unoccupied (0x3B) with keepalive', () => {
		expect(uplinkPayloadParser('3B0102809903E1CC010012', DeviceType.PirMini)).toStrictEqual({
			event: 'unoccupied',
			sensorTemperature: 24,
			relativeHumidity: 59.77,
			lux: 993,
			luxStatus: 'ok',
			batteryVoltage: 3.36,
			occupied: true,
			pirTriggerCount: 18,
		})
	})
	test('PIR trigger event (0x40) with keepalive', () => {
		expect(uplinkPayloadParser('400102809903E1CC010012', DeviceType.PirMini)).toStrictEqual({
			event: 'pirTrigger',
			sensorTemperature: 24,
			relativeHumidity: 59.77,
			lux: 993,
			luxStatus: 'ok',
			batteryVoltage: 3.36,
			occupied: true,
			pirTriggerCount: 18,
		})
	})
	test('Get PIR operation mode response (0x3F) with keepalive', () => {
		expect(uplinkPayloadParser('3F030102809903E1CC010012', DeviceType.PirMini)).toStrictEqual({
			pirOperationMode: 3,
			sensorTemperature: 24,
			relativeHumidity: 59.77,
			lux: 993,
			luxStatus: 'ok',
			batteryVoltage: 3.36,
			occupied: true,
			pirTriggerCount: 18,
		})
	})
	test('Get PIR blind time response (0x42) with keepalive', () => {
		expect(uplinkPayloadParser('4200B40102809903E1CC010012', DeviceType.PirMini)).toStrictEqual({
			pirBlindTime: 180,
			sensorTemperature: 24,
			relativeHumidity: 59.77,
			lux: 993,
			luxStatus: 'ok',
			batteryVoltage: 3.36,
			occupied: true,
			pirTriggerCount: 18,
		})
	})
	test('Get PIR counter reset flag response (0x44) with keepalive', () => {
		expect(uplinkPayloadParser('44000102809903E1CC010012', DeviceType.PirMini)).toStrictEqual({
			pirCounterResetFlag: 0,
			sensorTemperature: 24,
			relativeHumidity: 59.77,
			lux: 993,
			luxStatus: 'ok',
			batteryVoltage: 3.36,
			occupied: true,
			pirTriggerCount: 18,
		})
	})
	test('keepalive with light sensor disabled value (0xFFFF)', () => {
		expect(uplinkPayloadParser('01028880FFFFC80101AF', DeviceType.PirMini)).toStrictEqual({
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			lux: 0,
			luxStatus: 'disabled',
			batteryVoltage: 3.33,
			occupied: true,
			pirTriggerCount: 431,
		})
	})
	test('keepalive with light sensor error value (0xFFFC)', () => {
		expect(uplinkPayloadParser('01028880FFFCC80101AF', DeviceType.PirMini)).toStrictEqual({
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			lux: 0,
			luxStatus: 'sensor_error',
			batteryVoltage: 3.33,
			occupied: true,
			pirTriggerCount: 431,
		})
	})
	test('keepalive with light sensor max valid value (0xFFFA)', () => {
		expect(uplinkPayloadParser('01028880FFFAC80101AF', DeviceType.PirMini)).toStrictEqual({
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			lux: 65530,
			luxStatus: 'ok',
			batteryVoltage: 3.33,
			occupied: true,
			pirTriggerCount: 431,
		})
	})
})
describe('HTMini payload decoder', () => {
	test('simple keepalive(doc)', () => {
		expect(uplinkPayloadParser('01028880C8', DeviceType.HTMini)).toStrictEqual({
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
		})
	})
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('01028099E1', DeviceType.HTMini)).toStrictEqual({
			sensorTemperature: 24,
			relativeHumidity: 59.77,
			batteryVoltage: 3.54,
		})
	})
	test('keepalive with response of preloaded code', () => {
		expect(uplinkPayloadParser('120A01028880C8', DeviceType.HTMini)).toStrictEqual({
			keepAliveTime: 10,
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
		})
	})
	test('device version response (0x04) with keepalive', () => {
		expect(uplinkPayloadParser('04121101028880C8', DeviceType.HTMini)).toStrictEqual({
			deviceVersions: { hardware: 12, software: 11 },
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
		})
	})
	test('uplink type response (0x1B) with keepalive', () => {
		expect(uplinkPayloadParser('1B0101028880C8', DeviceType.HTMini)).toStrictEqual({
			uplinkType: '01',
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
		})
	})
	test('join retry period response (0x19) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('19C601028880C8', DeviceType.HTMini)).toStrictEqual({
			joinRetryPeriod: 16.5,
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
		})
	})
	test('watchdog params response (0x1D) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('1D020C01028880C8', DeviceType.HTMini)).toStrictEqual({
			watchDogParams: { wdpC: 2, wdpUc: 12 },
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
		})
	})
	test('LED brightness response (0x22) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('222F01028880C8', DeviceType.HTMini)).toStrictEqual({
			ledBrightness: 47,
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
		})
	})
	test('LoRaWAN region response (0xA4) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('A40001028880C8', DeviceType.HTMini)).toStrictEqual({
			region: 0,
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
		})
	})
	test('multiple command responses with keepalive', () => {
		expect(uplinkPayloadParser('120A1B00222F01028880C8', DeviceType.HTMini)).toStrictEqual({
			keepAliveTime: 10,
			uplinkType: '00',
			ledBrightness: 47,
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
		})
	})
	test('command response without keepalive', () => {
		expect(uplinkPayloadParser('222F', DeviceType.HTMini)).toStrictEqual({
			ledBrightness: 47,
		})
	})
})
describe('CO2Mini payload decoder', () => {
	test('simple keepalive(doc)', () => {
		expect(uplinkPayloadParser('01028880C80B18', DeviceType.CO2Mini)).toStrictEqual({
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
			CO2: 779,
		})
	})
	test('keepalive ignores the RFU bits of byte 6', () => {
		expect(uplinkPayloadParser('010299B3E1900F', DeviceType.CO2Mini)).toStrictEqual({
			sensorTemperature: 26.5,
			relativeHumidity: 69.92,
			batteryVoltage: 3.54,
			CO2: 400,
		})
	})
	test('keepalive with the maximum 13-bit CO2 value', () => {
		expect(uplinkPayloadParser('01028880C8FFF8', DeviceType.CO2Mini)).toStrictEqual({
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
			CO2: 8191,
		})
	})
	test('keep-alive period response (0x12) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('120A01028880C80B18', DeviceType.CO2Mini)).toStrictEqual({
			keepAliveTime: 10,
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
			CO2: 779,
		})
	})
	test('device version response (0x04) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('04111001028880C80B18', DeviceType.CO2Mini)).toStrictEqual({
			deviceVersions: { hardware: 11, software: 10 },
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
			CO2: 779,
		})
	})
	test('uplink type response (0x1B) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('1B0001028880C80B18', DeviceType.CO2Mini)).toStrictEqual({
			uplinkType: '00',
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
			CO2: 779,
		})
	})
	test('join retry period response (0x19) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('19C601028880C80B18', DeviceType.CO2Mini)).toStrictEqual({
			joinRetryPeriod: 16.5,
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
			CO2: 779,
		})
	})
	test('watchdog params response (0x1D) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('1D020C01028880C80B18', DeviceType.CO2Mini)).toStrictEqual({
			watchDogParams: { wdpC: 2, wdpUc: 12 },
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
			CO2: 779,
		})
	})
	test('LED brightness response (0x22) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('222F01028880C80B18', DeviceType.CO2Mini)).toStrictEqual({
			ledBrightness: 47,
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
			CO2: 779,
		})
	})
	test('CO2 measurement period response (0x25) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('250A0A0A01028880C80B18', DeviceType.CO2Mini)).toStrictEqual({
			measurementPeriod: { good_zone: 10, medium_zone: 10, bad_zone: 10 },
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
			CO2: 779,
		})
	})
	test('CO2 boundary levels response (0x27) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('27038405DC01028880C80B18', DeviceType.CO2Mini)).toStrictEqual({
			boundaryLevels: { good_medium: 900, medium_bad: 1500 },
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
			CO2: 779,
		})
	})
	test('CO2 auto-zero value response (0x29) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('29022101028880C80B18', DeviceType.CO2Mini)).toStrictEqual({
			autoZeroValue: 545,
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
			CO2: 779,
		})
	})
	test('CO2 auto-zero period response (0x2B) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('2B4801028880C80B18', DeviceType.CO2Mini)).toStrictEqual({
			autoZeroPeriod: 72,
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
			CO2: 779,
		})
	})
	test('LoRaWAN region response (0xA4) with keepalive(doc)', () => {
		expect(uplinkPayloadParser('A40001028880C80B18', DeviceType.CO2Mini)).toStrictEqual({
			region: 0,
			sensorTemperature: 24.8,
			relativeHumidity: 50,
			batteryVoltage: 3.33,
			CO2: 779,
		})
	})
	test('get-all-settings response without keepalive', () => {
		expect(
			uplinkPayloadParser('0411101214190C1B011D020C222F250A0A0A27038405DC2902212BC0', DeviceType.CO2Mini),
		).toStrictEqual({
			deviceVersions: { hardware: 11, software: 10 },
			keepAliveTime: 20,
			joinRetryPeriod: 1,
			uplinkType: '01',
			watchDogParams: { wdpC: 2, wdpUc: 12 },
			ledBrightness: 47,
			measurementPeriod: { good_zone: 10, medium_zone: 10, bad_zone: 10 },
			boundaryLevels: { good_medium: 900, medium_bad: 1500 },
			autoZeroValue: 545,
			autoZeroPeriod: 192,
		})
	})
	test('command response without keepalive', () => {
		expect(uplinkPayloadParser('27038405DC', DeviceType.CO2Mini)).toStrictEqual({
			boundaryLevels: { good_medium: 900, medium_bad: 1500 },
		})
	})
})
describe('MultiSensor payload decoder', () => {
	test('simple keepalive', () => {
		expect(uplinkPayloadParser('820F17CB2DA80D0600040A3A01DD03', DeviceType.MultiSensor)).toStrictEqual({
			averageTemperature: 45.9,
			minTemperature: 44.4,
			maxTemperature: 47,
			relativeHumidity: 45,
			pressure: 956.94,
			staticAQI: 25,
			eCO2: 508.24,
			bVOC: 4,
			lightLevel: 39,
			noiseLevel: 58,
			pirTriggerCount: 1,
			batteryVoltage: 3.51,
			pir: false,
			hallSensorEvent: false,
			staticAQIAccuracy: 1,
			powerSourceStatus: 1,
		})
	})
	test('keepalive with response of preloaded code', () => {
		expect(uplinkPayloadParser('1202820F17CB2DA80D0600040A3A01DD03', DeviceType.MultiSensor)).toStrictEqual({
			keepAliveTime: 2,
			averageTemperature: 45.9,
			minTemperature: 44.4,
			maxTemperature: 47,
			relativeHumidity: 45,
			pressure: 956.94,
			staticAQI: 25,
			eCO2: 508.24,
			bVOC: 4,
			lightLevel: 39,
			noiseLevel: 58,
			pirTriggerCount: 1,
			batteryVoltage: 3.51,
			pir: false,
			hallSensorEvent: false,
			staticAQIAccuracy: 1,
			powerSourceStatus: 1,
		})
	})
})

describe('IneproLorawanAddon payload decoder', () => {
	// hex rows copied from the payload specification v3, section 6; spaces are stripped
	const hex = (...rows: string[]) => rows.join('').replace(/\s/g, '')

	const LIVE_PRO380 = hex(
		'01 00 01 E8 48 00 00 A4 10 00 00 A0 28 00 00 A4 10',
		'09 00 09 06 08 FA 00 00 07 22 00 00 06 EF 00 00 07 22',
		'32 5F 00 00 00 00',
	)
	const LIVE_PRO380_DECODED = {
		totalActivePower: 12500,
		l1ActivePower: 4200,
		l2ActivePower: 4100,
		l3ActivePower: 4200,
		l1Voltage: 230.4,
		l2Voltage: 231,
		l3Voltage: 229.8,
		l1Current: 18.26,
		l2Current: 17.75,
		l3Current: 18.26,
		gridFrequency: 50,
		totalPowerFactor: 0.95,
		meterErrorCode: 0,
		l1CurrentDirection: 'forward',
		l2CurrentDirection: 'forward',
		l3CurrentDirection: 'forward',
	}
	const LIVE_NOT_AVAILABLE = hex(
		'01 80 00 00 00 80 00 00 00 80 00 00 00 80 00 00 00',
		'FF FF FF FF FF FF FF FF FF FF FF FF FF FF FF FF FF FF',
		'FF 80 FF FF FF FF',
	)
	const LIVE_NOT_AVAILABLE_DECODED = {
		totalActivePower: null,
		l1ActivePower: null,
		l2ActivePower: null,
		l3ActivePower: null,
		l1Voltage: null,
		l2Voltage: null,
		l3Voltage: null,
		l1Current: null,
		l2Current: null,
		l3Current: null,
		gridFrequency: null,
		totalPowerFactor: null,
		meterErrorCode: null,
		l1CurrentDirection: null,
		l2CurrentDirection: null,
		l3CurrentDirection: null,
	}
	const ENERGY = hex('03 6B 09 70 C0 00 01 E2 40 00 00 10 E1', '00 01 38 80 00 00 A9 C0 00 00 51 FB 02')
	const ENERGY_DECODED = {
		energyTimestamp: 1795780800, // 2026-11-27 12:00:00 UTC
		forwardActiveEnergy: 1234.56,
		reverseActiveEnergy: 43.21,
		t1ForwardActiveEnergy: 800,
		t2ForwardActiveEnergy: 434.56,
		totalReactiveEnergy: 209.87,
		activeTariff: 2,
		activeTariffSaved: true,
	}

	test('live data 0x01, Pro380 three-phase importing 12.5 kW (spec example A)', () => {
		expect(uplinkPayloadParser(LIVE_PRO380, DeviceType.IneproLorawanAddon)).toStrictEqual(LIVE_PRO380_DECODED)
	})

	test('live data 0x01, PRO1 single-phase: PRO380-only registers are real zeros, L2/L3 direction N/A (example B)', () => {
		const payload = hex(
			'01 00 00 53 FC 00 00 00 00 00 00 00 00 00 00 00 00',
			'09 37 00 00 00 00 00 00 03 90 00 00 00 00 00 00 00 00',
			'32 62 00 00 FF FF',
		)
		expect(uplinkPayloadParser(payload, DeviceType.IneproLorawanAddon)).toStrictEqual({
			totalActivePower: 2150,
			l1ActivePower: 0,
			l2ActivePower: 0,
			l3ActivePower: 0,
			l1Voltage: 235.9,
			l2Voltage: 0,
			l3Voltage: 0,
			l1Current: 9.12,
			l2Current: 0,
			l3Current: 0,
			gridFrequency: 50,
			totalPowerFactor: 0.98,
			meterErrorCode: 0,
			l1CurrentDirection: 'forward',
			l2CurrentDirection: null,
			l3CurrentDirection: null,
		})
	})

	test('live data 0x01, meter not reachable: every field is null, never 0 (example C)', () => {
		expect(uplinkPayloadParser(LIVE_NOT_AVAILABLE, DeviceType.IneproLorawanAddon)).toStrictEqual(
			LIVE_NOT_AVAILABLE_DECODED,
		)
	})

	test('live data 0x01: export is negative power, reverse direction, negative power factor, frequency range ends', () => {
		const payload = hex(
			'01 FF FE E4 CC 00 00 00 00 00 00 00 00 00 00 00 00',
			'09 00 FF FE 00 00 00 00 07 22 7F FF FF FF 00 00 00 00',
			'00 A1 05 01 00 FE',
		)
		expect(uplinkPayloadParser(payload, DeviceType.IneproLorawanAddon)).toStrictEqual({
			totalActivePower: -7250,
			l1ActivePower: 0,
			l2ActivePower: 0,
			l3ActivePower: 0,
			l1Voltage: 230.4,
			l2Voltage: 6553.4,
			l3Voltage: 0,
			l1Current: 18.26,
			l2Current: 21474836.47,
			l3Current: 0,
			gridFrequency: 45,
			totalPowerFactor: -0.95,
			meterErrorCode: 5,
			l1CurrentDirection: 'reverse',
			l2CurrentDirection: 'forward',
			l3CurrentDirection: null,
		})
	})

	test('energy data 0x03 with UTC (spec example D)', () => {
		expect(uplinkPayloadParser(ENERGY, DeviceType.IneproLorawanAddon)).toStrictEqual(ENERGY_DECODED)
	})

	test('energy data 0x03 before the first UTC sync, energy burst failed', () => {
		const payload = '03' + '00000000' + 'FF'.repeat(21)
		expect(uplinkPayloadParser(payload, DeviceType.IneproLorawanAddon)).toStrictEqual({
			energyTimestamp: null,
			forwardActiveEnergy: null,
			reverseActiveEnergy: null,
			t1ForwardActiveEnergy: null,
			t2ForwardActiveEnergy: null,
			totalReactiveEnergy: null,
			activeTariff: null,
			activeTariffSaved: null,
		})
	})

	test('energy data 0x03: unsaved tariff 0x11 and an unrecognised tariff 0x00', () => {
		expect(uplinkPayloadParser(ENERGY.slice(0, -2) + '11', DeviceType.IneproLorawanAddon)).toMatchObject({
			activeTariff: 1,
			activeTariffSaved: false,
		})
		expect(uplinkPayloadParser(ENERGY.slice(0, -2) + '00', DeviceType.IneproLorawanAddon)).toMatchObject({
			activeTariff: 0,
			activeTariffSaved: true,
		})
	})

	test('first uplink after boot: version, keep-alive period and uplink type, then live data (48 bytes)', () => {
		expect(uplinkPayloadParser('041110' + '120A' + '1B00' + LIVE_PRO380, DeviceType.IneproLorawanAddon)).toStrictEqual({
			deviceVersions: { hardware: 11, software: 10 },
			keepAliveTime: 10,
			uplinkType: '00',
			...LIVE_PRO380_DECODED,
		})
	})

	test('settings responses before an energy message', () => {
		expect(
			uplinkPayloadParser('1978' + '1D0218' + 'A400' + '141E' + ENERGY, DeviceType.IneproLorawanAddon),
		).toStrictEqual({
			joinRetryPeriod: 10,
			watchDogParams: { wdpC: 2, wdpUc: 24 },
			region: 0,
			energyUplinkPeriod: 30,
			...ENERGY_DECODED,
		})
	})

	test('disabled keep-alive, confirmed uplinks and disabled watchdog', () => {
		expect(uplinkPayloadParser('1200' + '1B01' + '1D0000' + ENERGY, DeviceType.IneproLorawanAddon)).toMatchObject({
			keepAliveTime: 0,
			uplinkType: '01',
			watchDogParams: { wdpC: false, wdpUc: false },
		})
	})

	test('Modbus read response 0x06: measurement register (Float ABCD) and configuration register', () => {
		expect(uplinkPayloadParser('0650020243663333' + LIVE_PRO380, DeviceType.IneproLorawanAddon)).toStrictEqual({
			modbusRegister: { address: 0x5002, addressHex: '5002', count: 2, rawValue: '43663333', value: 230.2 },
			...LIVE_PRO380_DECODED,
		})
		expect(uplinkPayloadParser('0660480100020000' + ENERGY, DeviceType.IneproLorawanAddon)).toMatchObject({
			modbusRegister: { address: 0x6048, addressHex: '6048', count: 1, rawValue: '0002', value: 2 },
		})
	})

	test('Modbus read response 0x06: a NaN register value is null, the raw bytes are kept', () => {
		expect(uplinkPayloadParser('065012027FC00000' + ENERGY, DeviceType.IneproLorawanAddon)).toMatchObject({
			modbusRegister: { address: 0x5012, addressHex: '5012', count: 2, rawValue: '7FC00000', value: null },
		})
	})

	test('meter fault event 0x07 with the meter unreachable', () => {
		expect(uplinkPayloadParser('0701' + LIVE_NOT_AVAILABLE, DeviceType.IneproLorawanAddon)).toStrictEqual({
			meterFaultCode: 1,
			meterFaultReason: 'timeout',
			...LIVE_NOT_AVAILABLE_DECODED,
		})
	})

	test('FUOTA bytes written 0xA0 keeps the raw address as sent', () => {
		expect(uplinkPayloadParser('a0000001b8' + ENERGY.toLowerCase(), DeviceType.IneproLorawanAddon)).toStrictEqual({
			fuota: { fuota_address: 440, fuota_address_raw: '000001b8' },
			...ENERGY_DECODED,
		})
	})

	test('an unknown response code stops the walk, but the trailing data message is still decoded', () => {
		expect(uplinkPayloadParser('041110' + '2A05' + ENERGY, DeviceType.IneproLorawanAddon)).toStrictEqual({
			deviceVersions: { hardware: 11, software: 10 },
			...ENERGY_DECODED,
		})
		expect(uplinkPayloadParser('2A05' + LIVE_PRO380, DeviceType.IneproLorawanAddon)).toStrictEqual(LIVE_PRO380_DECODED)
	})

	test('a cut message is not decoded', () => {
		expect(uplinkPayloadParser('120A' + '010001E848', DeviceType.IneproLorawanAddon)).toStrictEqual({
			keepAliveTime: 10,
		})
	})
})
