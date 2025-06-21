'use client';

import { CircleHelp, Clipboard } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

interface AuthInputProps {
	label: string;
	value: string;
	onChange: (value: string) => void;
	disabled: boolean;
	helpVideo: string;
}

export const AuthInput = ({
	label,
	value,
	onChange,
	disabled,
	helpVideo,
}: AuthInputProps) => (
	<div className="flex items-center gap-1 w-full sm:w-64 mx-auto">
		<Dialog>
			<DialogTrigger asChild>
				<Button disabled={disabled} variant="outline">
					<CircleHelp />
				</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogTitle className="text-center text-xl">
					Where I can find {label}?
				</DialogTitle>
				<DialogDescription>
					<video controls className="w-full h-auto">
						<source src={helpVideo} type="video/mp4" />
					</video>
				</DialogDescription>
			</DialogContent>
		</Dialog>
		<Input
			placeholder={`Paste your ${label.toUpperCase()}`}
			value={value.replace(/./g, '*')}
			onChange={e => onChange(e.target.value)}
			disabled={disabled}
		/>
		<Button
			variant="outline"
			onClick={() => navigator.clipboard.readText().then(onChange)}
			disabled={disabled}
		>
			<Clipboard />
		</Button>
	</div>
);
