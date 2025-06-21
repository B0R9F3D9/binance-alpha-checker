import { useMemo } from 'react';

import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface TokenFilterProps {
	tokenFilter: Record<string, boolean>;
	toggleTokenFilter: (token: string) => void;
	toggleAllTokenFilter: () => void;
	disabled: boolean;
}

export function TokenFilter({
	tokenFilter,
	toggleTokenFilter,
	toggleAllTokenFilter,
	disabled,
}: TokenFilterProps) {
	const buttonText = useMemo(
		() =>
			Object.values(tokenFilter).every(Boolean)
				? 'All'
				: Object.keys(tokenFilter)
						.filter(key => tokenFilter[key])
						.join(', ') || 'None',
		[tokenFilter],
	);

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					disabled={disabled}
					className="w-full sm:w-64 mx-auto truncate justify-start"
					variant="outline"
				>
					{`Token Filter: ${buttonText}`}
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				<DropdownMenuCheckboxItem
					checked={Object.values(tokenFilter).every(Boolean)}
					onSelect={e => e.preventDefault()}
					onCheckedChange={toggleAllTokenFilter}
				>
					<p className="text-sm font-medium">All</p>
				</DropdownMenuCheckboxItem>
				{Object.entries(tokenFilter).map(([symbol, checked]) => (
					<DropdownMenuCheckboxItem
						key={symbol}
						checked={checked}
						onSelect={e => e.preventDefault()}
						onCheckedChange={() => toggleTokenFilter(symbol)}
					>
						{symbol}
					</DropdownMenuCheckboxItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
