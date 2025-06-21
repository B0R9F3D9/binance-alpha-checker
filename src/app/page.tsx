import Link from 'next/link';
import { twMerge } from 'tailwind-merge';

import { Button } from '@/components/ui/button';
import { NAVIGATION } from '@/constants/navigation';

export default function Home() {
	return (
		<main className="flex flex-col items-center justify-center p-4">
			<div className="text-center mb-12">
				<h1
					className="text-4xl md:text-4xl font-bold mb-4 bg-gradient-to-r
				from-yellow-400 to-yellow-600 bg-clip-text text-transparent leading-tight"
				>
					Welcome to Binance Alpha Checker
				</h1>
				<p className="text-muted-foreground text-lg max-w-md mx-auto">
					Explore our checker tool to help you with your trading experience on{' '}
					<a
						href="https://www.binance.com/register?ref=GRO_14352_S84AF"
						className="text-primary hover:text-yellow-400 transition-colors duration-200 font-medium"
						target="_blank"
						rel="noopener noreferrer"
					>
						Binance.com
					</a>
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
				{NAVIGATION.map(link => (
					<div
						key={link.href}
						className="relative group bg-card rounded-lg p-6 shadow-md hover:shadow-xl
						transition-all duration-300 border border-border/50"
					>
						<Link
							href={link.href}
							className={twMerge(
								'flex flex-col items-center text-center',
								link.disabled && 'pointer-events-none',
							)}
						>
							<h2
								className={twMerge(
									'text-xl font-semibold mb-1 transition-colors',
									link.disabled
										? 'text-muted-foreground'
										: 'group-hover:text-yellow-400',
								)}
							>
								{link.label}
							</h2>
							<p className="text-sm text-muted-foreground mb-4">
								{link.description}
							</p>
							<Button
								variant={link.disabled ? 'outline' : 'default'}
								className={twMerge(
									'w-full font-semibold transition-colors cursor-pointer',
									link.disabled
										? 'bg-secondary border-secondary text-secondary-foreground'
										: 'bg-yellow-500/90 text-accent-foreground hover:bg-yellow-600/90',
								)}
								disabled={link.disabled}
							>
								{link.disabled ? 'Coming Soon' : 'Explore'}
							</Button>
						</Link>
						{link.disabled && (
							<span
								className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-500 to-yellow-600
							text-white text-xs font-semibold px-2 py-0.5 rounded transform rotate-12 shadow-md"
							>
								Soon
							</span>
						)}
					</div>
				))}
			</div>
		</main>
	);
}
