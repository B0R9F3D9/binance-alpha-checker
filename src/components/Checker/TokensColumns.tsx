import type { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown } from 'lucide-react';
import Image from 'next/image';

import { ColumnItem } from '@/components/DataTable';
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from '@/components/ui/hover-card';
import { ORDER_STATUSES } from '@/constants/checker';
import { formatCurrency } from '@/lib/utils';
import type { CheckerStats } from '@/types/checker';
import { Button } from '@/ui/button';

export const TOKENS_COLUMNS: ColumnDef<CheckerStats['tokens'][number]>[] = [
	{
		accessorKey: 'symbol',
		header: ({ column }) => (
			<Button
				variant="ghost"
				onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
				className="w-full justify-center"
			>
				Token
				<ArrowUpDown className="ml-2 h-4 w-4" />
			</Button>
		),
		cell: ({ row }) => (
			<ColumnItem className="flex items-center justify-center gap-2 font-medium">
				<div className="relative">
					<Image
						width={32}
						height={32}
						className="rounded-2xl w-8 h-8"
						src={row.original.tokenIcon}
						alt=""
					/>
					<Image
						width={14}
						height={14}
						className="rounded-2xl absolute bottom-0 right-0"
						src={row.original.chainIcon}
						alt=""
					/>
				</div>
				{row.getValue('symbol')}
			</ColumnItem>
		),
	},
	{
		accessorKey: 'volume',
		header: ({ column }) => (
			<Button
				variant="ghost"
				onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
				className="w-full justify-center"
			>
				Volume
				<ArrowUpDown className="ml-2 h-4 w-4" />
			</Button>
		),
		cell: ({ row }) => (
			<ColumnItem>{formatCurrency(row.getValue('volume'))}</ColumnItem>
		),
	},
	// {
	// 	accessorKey: 'slippage',
	// 	header: ({ column }) => (
	// 		<Button
	// 			variant="ghost"
	// 			onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
	// 			className="w-full justify-center"
	// 		>
	// 			Slippage loss
	// 			<ArrowUpDown className="ml-2 h-4 w-4" />
	// 		</Button>
	// 	),
	// 	cell: ({ row }) => {
	// 		const value = row.getValue<number>('slippage');
	// 		return (
	// 			<ColumnItem>
	// 				{(value > 0 ? '+' : '') + formatCurrency(value)}
	// 			</ColumnItem>
	// 		);
	// 	},
	// },
	{
		accessorKey: 'fee',
		header: ({ column }) => (
			<Button
				variant="ghost"
				onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
				className="w-full justify-center"
			>
				Fee loss
				<ArrowUpDown className="ml-2 h-4 w-4" />
			</Button>
		),
		cell: ({ row }) => (
			<ColumnItem>{formatCurrency(row.getValue('fee'))}</ColumnItem>
		),
	},
	{
		accessorKey: 'orders',
		header: ({ column }) => (
			<Button
				variant="ghost"
				onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
				className="w-full justify-center"
			>
				Orders
				<ArrowUpDown className="ml-2 h-4 w-4" />
			</Button>
		),
		cell: ({ row }) => (
			<ColumnItem>
				<HoverCard>
					<HoverCardTrigger className="cursor-pointer hover:underline">
						{
							row.getValue<CheckerStats['tokens'][number]['orders']>('orders')
								.length
						}
					</HoverCardTrigger>
					<HoverCardContent>
						{ORDER_STATUSES.map(s => (
							<p key={s.value}>
								{s.label}:{' '}
								{
									row
										.getValue<
											CheckerStats['tokens'][number]['orders']
										>('orders')
										.filter(o => o.status === s.value).length
								}
							</p>
						))}
					</HoverCardContent>
				</HoverCard>
			</ColumnItem>
		),
	},
];
