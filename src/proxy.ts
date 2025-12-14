// proxy.ts 必须与app同一目录
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
	console.log('--- I am a proxy ---');
	return NextResponse.redirect(new URL('/home', request.url));
}

// 中间件匹配原则，不在这个范围内则不会执行 middleware 逻辑
export const config = {
	matcher: '/',
};
