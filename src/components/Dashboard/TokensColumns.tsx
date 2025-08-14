import type { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown } from 'lucide-react';
import Image from 'next/image';

import { ColumnItem } from '@/components/DataTable';
import { formatCurrency } from '@/lib/utils';
import { DashboardStats } from '@/types/dashboard';
import { Button } from '@/ui/button';

export const TOKENS_COLUMNS: ColumnDef<DashboardStats[number]>[] = [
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
						width={24}
						height={24}
						className="rounded-2xl w-6 h-6"
						src={row.original.token.iconUrl}
						alt=""
						loading="lazy"
					/>
					<Image
						width={14}
						height={14}
						className="rounded-2xl absolute bottom-0 right-0"
						src={row.original.token.chainIconUrl}
						alt=""
						loading="lazy"
					/>
				</div>
				{row.original.token.symbol}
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
];
