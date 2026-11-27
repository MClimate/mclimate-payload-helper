import { BaseCommand, CommandBuilder } from '@/encoders'
import { CustomError } from '@/utils'

describe('IneproLorawanAddonCommands payload encoder', () => {
	const commandBuilder = new CommandBuilder('inepro_lorawan_addon')

	test('SetKeepAlive encodes minutes (spec example 0x020F)', () => {
		const command = commandBuilder.build('SetKeepAlive', { time: 15 })
		expect(command).toStrictEqual(new BaseCommand('SetKeepAlive', 0x02, '0F'))
		expect(commandBuilder.combine([command])).toBe('020F')
	})

	test('SetKeepAlive accepts 0, which disables the periodic live uplink (spec example 0x0200)', () => {
		expect(commandBuilder.build('SetKeepAlive', { time: 0 })).toStrictEqual(new BaseCommand('SetKeepAlive', 0x02, '00'))
	})

	test('Invalid SetKeepAlive throws validation error', () => {
		expect(() => commandBuilder.build('SetKeepAlive', { time: 256 })).toThrow(CustomError)
	})

	test('WriteModbusRegister encodes address and value (spec example 0x0560480002 = tariff T2)', () => {
		const command = commandBuilder.build('WriteModbusRegister', { address: 0x6048, value: 2 })
		expect(command).toStrictEqual(new BaseCommand('WriteModbusRegister', 0x05, '6048', '0002'))
		expect(commandBuilder.combine([command])).toBe('0560480002')
	})

	test('Invalid WriteModbusRegister throws validation error', () => {
		expect(() => commandBuilder.build('WriteModbusRegister', { address: 0x10000, value: 2 })).toThrow(CustomError)
		expect(() => commandBuilder.build('WriteModbusRegister', { address: 0x6048 })).toThrow(CustomError)
	})

	test('ReadModbusRegister encodes address and register count (spec example 0x06501202)', () => {
		const command = commandBuilder.build('ReadModbusRegister', { address: 0x5012, count: 2 })
		expect(command).toStrictEqual(new BaseCommand('ReadModbusRegister', 0x06, '5012', '02'))
		expect(commandBuilder.combine([command])).toBe('06501202')
	})

	test('Invalid ReadModbusRegister count throws validation error', () => {
		expect(() => commandBuilder.build('ReadModbusRegister', { address: 0x5012, count: 3 })).toThrow(CustomError)
	})

	test('ForceLiveUplink and ForceEnergyUplink combine into one downlink (spec example 0x0809)', () => {
		const live = commandBuilder.build('ForceLiveUplink')
		const energy = commandBuilder.build('ForceEnergyUplink')
		expect(live).toStrictEqual(new BaseCommand('ForceLiveUplink', 0x08))
		expect(energy).toStrictEqual(new BaseCommand('ForceEnergyUplink', 0x09))
		expect(commandBuilder.combine([live, energy])).toBe('0809')
	})

	test('SetEnergyUplinkPeriod encodes minutes (spec example 0x133C)', () => {
		const command = commandBuilder.build('SetEnergyUplinkPeriod', { period: 60 })
		expect(command).toStrictEqual(new BaseCommand('SetEnergyUplinkPeriod', 0x13, '3C'))
		expect(commandBuilder.combine([command])).toBe('133C')
	})

	test('Invalid SetEnergyUplinkPeriod throws validation error (0 is ignored by the device)', () => {
		expect(() => commandBuilder.build('SetEnergyUplinkPeriod', { period: 0 })).toThrow(CustomError)
	})

	test('GetEnergyUplinkPeriod emits get command', () => {
		expect(commandBuilder.build('GetEnergyUplinkPeriod')).toStrictEqual(new BaseCommand('GetEnergyUplinkPeriod', 0x14))
	})

	test('SetActiveTariff encodes saved and unsaved tariffs', () => {
		expect(commandBuilder.build('SetActiveTariff', { tariff: 2 })).toStrictEqual(
			new BaseCommand('SetActiveTariff', 0x15, '02'),
		)
		expect(commandBuilder.build('SetActiveTariff', { tariff: 0x11 })).toStrictEqual(
			new BaseCommand('SetActiveTariff', 0x15, '11'),
		)
	})

	test('Invalid SetActiveTariff throws validation error', () => {
		expect(() => commandBuilder.build('SetActiveTariff', { tariff: 3 })).toThrow(CustomError)
	})

	test('ResetTripCounter emits command', () => {
		expect(commandBuilder.build('ResetTripCounter')).toStrictEqual(new BaseCommand('ResetTripCounter', 0x16))
	})

	test('SetCombinationCode encodes the meter combination codes, C-10 included', () => {
		expect(commandBuilder.build('SetCombinationCode', { code: 4 })).toStrictEqual(
			new BaseCommand('SetCombinationCode', 0x17, '04'),
		)
		expect(commandBuilder.build('SetCombinationCode', { code: 10 })).toStrictEqual(
			new BaseCommand('SetCombinationCode', 0x17, '0A'),
		)
	})

	test('Invalid SetCombinationCode throws validation error', () => {
		expect(() => commandBuilder.build('SetCombinationCode', { code: 2 })).toThrow(CustomError)
	})

	test('RestartDevice emits command', () => {
		expect(commandBuilder.build('RestartDevice')).toStrictEqual(new BaseCommand('RestartDevice', 0xa5))
	})

	test('family commands come from GeneralCommands (spec example 0x0412 = version and keep-alive period)', () => {
		expect(commandBuilder.combine([commandBuilder.build('GetDeviceVersion'), commandBuilder.build('GetKeepAlive')])).toBe(
			'0412',
		)
		expect(commandBuilder.build('SetJoinRetryPeriod', { period: 10 })).toStrictEqual(
			new BaseCommand('SetJoinRetryPeriod', 0x10, '78'),
		)
		expect(commandBuilder.build('SetUplinkType', { type: '01' })).toStrictEqual(
			new BaseCommand('SetUplinkType', 0x11, '01'),
		)
		expect(commandBuilder.build('SetWatchDogParams', { confirmedUplinks: 2, unconfirmedUplinks: 24 })).toStrictEqual(
			new BaseCommand('SetWatchDogParams', 0x1c, '02', '18'),
		)
		expect(commandBuilder.build('GetWatchDogParams')).toStrictEqual(new BaseCommand('GetWatchDogParams', 0x1d))
		expect(commandBuilder.build('GetRegion')).toStrictEqual(new BaseCommand('GetRegion', 0xa4))
	})
})
