import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Dashboard - Binance Alpha',
};

export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return children;
}
