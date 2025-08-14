import type { DateRange } from 'react-day-picker';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { formatDateRange } from '@/lib/utils';
import { IDateRange } from '@/types';

interface DateFilterProps {
	dateFilter: DateRange | undefined;
	setDateFilter: (range: DateRange | undefined) => void;
	dateRanges: IDateRange[];
	disabled: boolean;
}

export function DateFilter({
	dateFilter,
	setDateFilter,
	dateRanges,
	disabled,
}: DateFilterProps) {
	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button
					variant="outline"
					disabled={disabled}
					className="w-full sm:w-64 mx-auto truncate justify-start"
				>
					<p className="truncate">
						Date Filter:{' '}
						{dateRanges.find(
							r => r.from === dateFilter?.from && r.to === dateFilter?.to,
						)?.label || formatDateRange(dateFilter)}
					</p>
				</Button>
			</PopoverTrigger>
			<PopoverContent className="w-auto p-2">
				<Select
					value={
						dateRanges.find(
							r => r.from === dateFilter?.from && r.to === dateFilter?.to,
						)?.label || ''
					}
					onValueChange={value =>
						setDateFilter(dateRanges.find(r => r.label === value))
					}
				>
					<SelectTrigger className="w-full">
						<SelectValue placeholder="Select preset" />
					</SelectTrigger>
					<SelectContent>
						{dateRanges.map(range => (
							<SelectItem key={range.label} value={range.label}>
								{range.label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>

				<Calendar
					mode="range"
					defaultMonth={dateFilter?.from}
					selected={dateFilter}
					onSelect={setDateFilter}
					className="mt-2"
				/>
			</PopoverContent>
		</Popover>
	);
}
