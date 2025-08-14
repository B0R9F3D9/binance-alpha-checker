import type { OrderStatus } from '@/types/checker';

export const ORDER_STATUSES: {
	value: OrderStatus;
	label: string;
	color: string;
}[] = [
	{
		value: 'FILLED',
		label: 'Filled',
		color: 'text-green-500',
	},
	{
		value: 'PARTIALLY_FILLED',
		label: 'Partially Filled',
		color: 'text-green-300',
	},
	{
		value: 'EXPIRED',
		label: 'Expired',
		color: 'text-red-300',
	},
	{
		value: 'CANCELED',
		label: 'Canceled',
		color: 'text-red-400',
	},
	{
		value: 'REJECTED',
		label: 'Rejected',
		color: 'text-red-600',
	},
] as const;
