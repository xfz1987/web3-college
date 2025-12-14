import 'server-only';

import { headers } from 'next/headers';
import { cache } from 'react';
import { createCaller } from '@/server/root';
import { createTRPCContext } from '@/server/trpc';

/**
 * This wraps the `createTRPCContext` helper and provides the required context for the tRPC API when
 * handling a tRPC call from a React Server Component.
 */
const createContext = cache(async() => {
	const heads = new Headers(await headers());
	heads.set('x-trpc-source', 'rsc');

	return createTRPCContext({
		headers: heads,
	});
});

export const api = createCaller(createContext, {
  // onError: ({ error }) => {
  //   // 统一error处理，上报错误日志
  //   throw new TRPCError({
  //     code: error.code, //'INTERNAL_SERVER_ERROR',
  //     message: error.message,
  //     cause: error.cause,
  //   });
  // },
});