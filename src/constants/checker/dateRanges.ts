import { IDateRange } from '@/types';

export const DATE_RANGES: IDateRange[] = [
	{ label: 'All Time', from: undefined, to: undefined },
	{
		label: 'Today',
		from: new Date(new Date().setDate(new Date().getDate() - 1)),
		to: new Date(),
	},
	{
		label: 'Yesterday',
		from: new Date(new Date().setDate(new Date().getDate() - 2)),
		to: new Date(new Date().setDate(new Date().getDate() - 1)),
	},
];
