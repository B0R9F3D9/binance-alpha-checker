import { Loader2 } from 'lucide-react';

import { formatCurrency } from '@/lib/utils';
import type { CheckerStats } from '@/types/checker';

interface CheckerStatsProps {
	stats: CheckerStats;
	isLoading: boolean;
}

export function CheckerStats({ stats, isLoading }: CheckerStatsProps) {
	const STATS = [
		{
			label: 'Volume',
			value: stats.volume,
			format: formatCurrency,
		},
		// {
		// 	label: 'Loss on slippage',
		// 	value: stats.slippage,
		// 	format: (v: number) => (v > 0 ? '+' : '') + formatCurrency(v),
		// },
		{
			label: 'Loss on fee',
			value: stats.fee,
			format: formatCurrency,
		},
		{
			label: 'Orders',
			value: stats.orders.length,
			format: (value: number) => value.toLocaleString(),
		},
	];

	return (
		<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-lg shadow-md dark:border">
			{STATS.map(({ label, value, format }) => (
				<div key={label} className="text-center">
					<p className="text-sm">{label}</p>
					<p className="text-lg font-semibold">
						{isLoading ? (
							<Loader2 className="animate-spin mx-auto" />
						) : (
							format(value)
						)}
					</p>
				</div>
			))}
		</div>
	);
}
