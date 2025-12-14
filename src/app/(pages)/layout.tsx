import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { TRPCReactProvider } from '@/trpc/react';
import DashboardLayout from '@/app/components/layout/DashboardLayout';
import './globals.css';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: {
		template: '%s | Web3 College',
		default: 'Web3 Colleg',
	},
	description: 'Here you can teach or learn lessons of web3',
	keywords: ['web3', 'nextjs', 'react', 'typescript'],
	// 当页面被分享到社交平台时，会显示该图片（public目录下）
	// openGraph: {
	//   images: '/xxx.png',
	// },
	// 这个地址作为某些配置项的前缀
	// metadataBase: new URL('https://yideng.shop'),
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<TRPCReactProvider>
					<DashboardLayout>{children}</DashboardLayout>
				</TRPCReactProvider>
			</body>
		</html>
	);
}
