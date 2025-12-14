import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	reactStrictMode: true,
	reactCompiler: true,
	images: {
		unoptimized: true,
		remotePatterns: [
			{
				protocol: 'https',
				hostname: '*',
				pathname: '/**', // 允许加载所有路径
			},
		],
		// 使用云服务提供商来优化图像，而不是使用 Next.js 内置的图像优化 API
		// loader: 'custom',
		// loaderFile: './my/image/loader.js', // (看文档)必须指向 Next.js 应用程序根目录下的一个文件。该文件必须导出一个返回字符串的默认函数
	},
	webpack: (config, { dev, isServer }) => {
		config.resolve.fallback = { fs: false, net: false, tls: false };
		return config;
	},
};

export default nextConfig;
