import type { ColumnDef } from '@tanstack/react-table';
import { formatDistanceToNow } from 'date-fns';
import { ArrowUpDown, TrendingDown, TrendingUp } from 'lucide-react';
import Image from 'next/image';

import { ColumnItem } from '@/components/DataTable';
import { Button } from '@/components/ui/button';
import { ORDER_STATUSES } from '@/constants/checker';
import { formatCurrency } from '@/lib/utils';
import type { CheckerStats } from '@/types/checker';

export const ORDERS_COLUMNS: ColumnDef<CheckerStats['orders'][number]>[] = [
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
		accessorKey: 'side',
		header: ({ column }) => (
			<Button
				variant="ghost"
				onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
				className="w-full justify-center"
			>
				Side
				<ArrowUpDown className="ml-2 h-4 w-4" />
			</Button>
		),
		cell: ({ row }) => (
			<ColumnItem>
				{row.getValue('side') === 'BUY' ? (
					<span className="flex items-center">
						<TrendingUp className="mr-1 h-4 w-4 text-green-500" /> Buy
					</span>
				) : (
					<span className="flex items-center">
						<TrendingDown className="mr-1 h-4 w-4 text-red-500" /> Sell
					</span>
				)}
			</ColumnItem>
		),
	},
	{
		accessorKey: 'price',
		header: ({ column }) => (
			<Button
				variant="ghost"
				onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
				className="w-full justify-center"
			>
				Price
				<ArrowUpDown className="ml-2 h-4 w-4" />
			</Button>
		),
		cell: ({ row }) => <ColumnItem>{row.getValue('price')}</ColumnItem>,
	},
	{
		accessorKey: 'quantity',
		header: ({ column }) => (
			<Button
				variant="ghost"
				onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
				className="w-full justify-center"
			>
				Quantity
				<ArrowUpDown className="ml-2 h-4 w-4" />
			</Button>
		),
		cell: ({ row }) => <ColumnItem>{row.getValue('quantity')}</ColumnItem>,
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
	{
		accessorKey: 'time',
		header: ({ column }) => (
			<Button
				variant="ghost"
				onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
				className="w-full justify-center"
			>
				Date
				<ArrowUpDown className="ml-2 h-4 w-4" />
			</Button>
		),
		cell: ({ row }) => (
			<ColumnItem>
				<div className="group relative">
					<span className="cursor-help">
						{formatDistanceToNow(new Date(row.getValue('time')), {
							addSuffix: true,
						})}
					</span>
					<span
						className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden
							group-hover:block bg-secondary text-secondary-foreground text-xs rounded py-1 px-2"
					>
						{new Date(row.getValue('time')).toLocaleString('en-UK')}
					</span>
				</div>
			</ColumnItem>
		),
	},
	{
		accessorKey: 'status',
		header: ({ column }) => (
			<Button
				variant="ghost"
				onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
				className="w-full justify-center"
			>
				Status
				<ArrowUpDown className="ml-2 h-4 w-4" />
			</Button>
		),
		cell: ({ row }) => {
			const status = ORDER_STATUSES.find(
				s => s.value === row.getValue('status'),
			);
			if (!status) return <ColumnItem>{row.getValue('status')}</ColumnItem>;
			return <ColumnItem className={status.color}>{status.label}</ColumnItem>;
		},
	},
];
