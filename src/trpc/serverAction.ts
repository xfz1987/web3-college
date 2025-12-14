import 'server-only';

import { headers } from 'next/headers';
import { cache } from 'react';

import { createTRPCContext, createActionCaller } from '@/server/trpc';
import { experimental_nextAppDirCaller } from '@trpc/server/adapters/next-app-dir';

const createContext = cache(async () => {
  const heads = new Headers(await headers());
  heads.set('x-trpc-source', 'rsc');

  return createTRPCContext({
    headers: heads,
  });
});

export const serverAction = createActionCaller(
  experimental_nextAppDirCaller({
    createContext,
    // onError: (opts) => {
    //   opts.error;
    // },
  })
);
