import { initTRPC, TRPCError } from '@trpc/server';
import superjson from 'superjson';
import { ZodError } from 'zod';
// import type { CreateNextContextOptions } from '@trpc/server/adapters/next';

export const createTRPCContext = async (opts: { headers: Headers }) => {
	const session = { sessionId: 'test' };
	// const token = opts.headers.get('authorization')?.split(' ')[1];

	return {
		session,
		headers: opts.headers,
	};
};

export type Context = Awaited<ReturnType<typeof createTRPCContext>>;

// Limiting Batch Size
// Create a context that checks batch size
// export async function createContext(opts: CreateHTTPContextOptions) {
//   if (opts.info.calls.length > 10) {
//     throw new TRPCError({
//       code: 'TOO_MANY_REQUESTS',
//       message: `Batch size limit of ${10} exceeded`,
//     });
//   }
//   return {};
// }


const t = initTRPC.context<Context>().create({
	transformer: superjson,
	errorFormatter({ shape, error }) {
		return {
			...shape,
			data: {
				...shape.data,
				zodError: error.cause instanceof ZodError ? error.cause.flatten() : null,
			},
		};
	},
});

export const createCallerFactory = t.createCallerFactory;

export const createTRPCRouter = t.router;

export const publicProcedure = t.procedure;

export const authedProcedure = t.procedure.use(({ ctx, next }) => {
	// console.log('------', ctx.session);
	if (!ctx.session || !ctx.session.sessionId) {
		throw new TRPCError({ code: 'UNAUTHORIZED' });
	}
	return next({
		ctx: {
			// infers the `session` as non-nullable
			session: { ...ctx.session },
		},
	});
});

export const createActionCaller = authedProcedure.experimental_caller;



