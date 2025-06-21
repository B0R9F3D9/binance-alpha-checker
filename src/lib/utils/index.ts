import { type ClassValue, clsx } from 'clsx';
import { DateRange } from 'react-day-picker';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function formatCurrency(value: number) {
	return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

export function formatDateRange(dateRange: DateRange | undefined): string {
	if (!dateRange?.from || !dateRange?.to) return 'All Time';
	const from = dateRange.from.toLocaleDateString('en-US', {
		month: '2-digit',
		day: '2-digit',
	});
	const to = dateRange.to.toLocaleDateString('en-US', {
		month: '2-digit',
		day: '2-digit',
	});
	return `${from} - ${to}`;
}
