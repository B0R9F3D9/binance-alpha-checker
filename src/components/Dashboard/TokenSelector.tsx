import { Check } from 'lucide-react';
import Image from 'next/image';
import { useMemo } from 'react';

import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Token } from '@/types/api/token';

interface DashboardTokenSelectorProps {
	tokens: Token[];
	selectedTokens: Token[];
	toggleTokenSelection: (token: Token) => void;
	disabled: boolean;
}

export function TokenSelector({
	tokens,
	selectedTokens,
	toggleTokenSelection,
	disabled,
}: DashboardTokenSelectorProps) {
	const buttonText = useMemo(
		() =>
			'Selected tokens: ' +
			(selectedTokens.length
				? selectedTokens.map(token => token.symbol).join(', ')
				: 'None'),
		[selectedTokens],
	);

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					disabled={disabled}
					className="w-full sm:w-64 mx-auto truncate justify-start"
					variant="outline"
				>
					{buttonText}
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent className="max-h-96 overflow-y-auto">
				{tokens.map(token => (
					<DropdownMenuItem
						key={token.alphaId}
						onSelect={e => {
							e.preventDefault();
							toggleTokenSelection(token);
						}}
					>
						<div className="relative">
							<Image
								width={24}
								height={24}
								className="rounded-2xl w-6 h-6"
								src={token.iconUrl}
								alt=""
								loading="lazy"
							/>
							<Image
								width={14}
								height={14}
								className="rounded-2xl absolute bottom-0 right-0"
								src={token.chainIconUrl}
								alt=""
								loading="lazy"
							/>
						</div>
						<span className="font-medium">{token.symbol}</span>
						{selectedTokens.includes(token) && <Check />}
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
