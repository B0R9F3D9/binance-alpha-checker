import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Checker - Binance Alpha',
};

export default function CheckerLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return children;
}
