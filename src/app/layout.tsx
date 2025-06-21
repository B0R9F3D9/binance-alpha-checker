import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { ThemeProvider } from '@/components/theme-provider';

import './globals.css';

const montserrat = Montserrat({
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: 'Binance Alpha Checker',
	description: 'Binance Alpha Checker by b0r9f3d9',
	openGraph: {
		title: 'Binance Alpha Checker',
		description: 'Binance Alpha Checker made by b0r9f3d9',
		url: 'https://binance-alpha-checker.vercel.app/',
		siteName: 'Binance Alpha Checker',
		images: [
			{
				url: 'https://binance-alpha-checker.vercel.app/logo.png',
				width: 1920,
				height: 1080,
				alt: 'Binance Alpha Checker',
			},
		],
		locale: 'en_US',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Binance Alpha Checker',
		description: 'Binance Alpha Checker made by b0r9f3d9',
		images: ['https://binance-alpha-checker.vercel.app/logo.png'],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<meta name="apple-mobile-web-app-title" content="Binance Alpha Checker" />
			<body className={`${montserrat.className} antialiased`}>
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange
				>
					<div className="flex flex-col min-h-screen justify-between gap-8">
						<Header />
						{children}
						<Footer />
					</div>
				</ThemeProvider>
			</body>
		</html>
	);
}
