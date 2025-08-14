import { Bar, BarChart, CartesianGrid, Cell, XAxis } from 'recharts';

import {
	ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from '@/components/ui/chart';
import { DashboardStats } from '@/types/dashboard';

interface DashboardChartProps {
	data: DashboardStats;
}

const config = {
	volume: {
		label: 'Volume',
	},
} satisfies ChartConfig;

const colors = Array.from({ length: 10 }, (_, i) => `var(--chart-${i + 1})`);

export function Chart({ data }: DashboardChartProps) {
	return (
		<ChartContainer config={config}>
			<BarChart accessibilityLayer data={data}>
				<CartesianGrid vertical={false} />
				<XAxis
					dataKey="token.symbol"
					tickLine={false}
					tickMargin={10}
					axisLine={false}
				/>
				<ChartTooltip
					cursor={false}
					content={<ChartTooltipContent hideLabel />}
				/>
				<Bar dataKey="volume" radius={8}>
					{data.map((_, index) => (
						<Cell key={index} fill={colors[index % colors.length]} />
					))}
				</Bar>
			</BarChart>
		</ChartContainer>
	);
}
