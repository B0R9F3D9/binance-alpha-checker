import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Binance Alpha Checker',
};

export default function CheckerLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return children;
}
