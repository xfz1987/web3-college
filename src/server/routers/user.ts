import { z } from 'zod';
import { createTRPCRouter, authedProcedure, publicProcedure } from '../trpc';

export const userRouter = createTRPCRouter({
	whoami: authedProcedure.input(z.string()).query(async ({ ctx, input }) => {
		console.log('ctx:', ctx);
		console.log('input:', input);
		return {
			name: 'hello'
		}
	}),
	login: publicProcedure
		.input(
			z.object({
				email: z.string().email(),
			})
		)
		.mutation(({ ctx, input }) => {
			console.log(ctx, input);

			return 'Login success';
		}),
});
