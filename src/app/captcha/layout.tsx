import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Captcha - Binance Alpha',
};

export default function CaptchaLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return children;
}
