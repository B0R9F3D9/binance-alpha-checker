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
import { DATE_RANGES } from '@/constants/checker/dateRanges';
import { formatDateRange } from '@/lib/utils/checker';

interface DateFilterProps {
	dateFilter: DateRange | undefined;
	setDateFilter: (range: DateRange | undefined) => void;
	disabled: boolean;
}

export function DateFilter({
	dateFilter,
	setDateFilter,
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
					{/* <CalendarIcon className="mr-2 h-4 w-4 shrink-0" /> */}
					<p className="truncate">
						Date Filter:{' '}
						{DATE_RANGES.find(
							r => r.from === dateFilter?.from && r.to === dateFilter?.to,
						)?.label || formatDateRange(dateFilter)}
					</p>
				</Button>
			</PopoverTrigger>
			<PopoverContent className="w-auto p-2">
				<Select
					value={
						DATE_RANGES.find(
							r => r.from === dateFilter?.from && r.to === dateFilter?.to,
						)?.label || ''
					}
					onValueChange={value =>
						setDateFilter(DATE_RANGES.find(r => r.label === value))
					}
				>
					<SelectTrigger className="w-full">
						<SelectValue placeholder="Select preset" />
					</SelectTrigger>
					<SelectContent>
						{DATE_RANGES.map(range => (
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
