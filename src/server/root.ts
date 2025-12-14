import { createCallerFactory, createTRPCRouter } from './trpc';
import { userRouter } from './routers/user';
import { testRouter } from './routers/test';

export const appRouter = createTRPCRouter({
	user: userRouter,
	test: testRouter,
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);
