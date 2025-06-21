import { useMemo } from 'react';

import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ORDER_STATUSES } from '@/constants/checker/status';
import type { OrderStatus } from '@/types/checker';

interface StatusFilterProps {
	statusFilter: Record<OrderStatus, boolean>;
	toggleStatusFilter: (status: OrderStatus) => void;
	toggleAllStatusFilter: () => void;
	disabled: boolean;
}

export function StatusFilter({
	statusFilter,
	toggleStatusFilter,
	toggleAllStatusFilter,
	disabled,
}: StatusFilterProps) {
	const buttonText = useMemo(
		() =>
			Object.values(statusFilter).every(Boolean)
				? 'All'
				: ORDER_STATUSES.map(
						status => statusFilter[status.value as OrderStatus] && status.label,
					)
						.filter(Boolean)
						.join(', ') || 'None',
		[statusFilter],
	);

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					disabled={disabled}
					className="w-full sm:w-64 mx-auto truncate justify-start"
					variant="outline"
				>
					{`Status Filter: ${buttonText}`}
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				<DropdownMenuCheckboxItem
					checked={Object.values(statusFilter).every(Boolean)}
					onSelect={e => e.preventDefault()}
					onCheckedChange={toggleAllStatusFilter}
				>
					<span className="text-sm font-medium">All</span>
				</DropdownMenuCheckboxItem>
				{ORDER_STATUSES.map(status => (
					<DropdownMenuCheckboxItem
						key={status.value}
						checked={statusFilter[status.value as OrderStatus]}
						onSelect={e => e.preventDefault()}
						onCheckedChange={() => toggleStatusFilter(status.value)}
					>
						{status.label}
					</DropdownMenuCheckboxItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
