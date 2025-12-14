import { z } from 'zod';
import { createTRPCRouter, publicProcedure } from '../trpc';

// GraphQL 请求配置
const GRAPHQL_ENDPOINT = 'http://localhost:3111/graphql';

// User 类型定义
interface User {
	id: number;
	email: string;
	name?: string | null;
	createdAt: string;
}

// GraphQL 请求函数
async function graphqlRequest<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
	const response = await fetch(GRAPHQL_ENDPOINT, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			query,
			variables,
		}),
	});

	const result = await response.json();

	if (result.errors) {
		throw new Error(result.errors[0]?.message || 'GraphQL request failed');
	}

	return result.data;
}

export const testRouter = createTRPCRouter({
	// 创建用户
	createUser: publicProcedure
		.input(
			z.object({
				email: z.string().email(),
				name: z.string().optional(),
			})
		)
		.mutation(async ({ input }) => {
			const mutation = `
				mutation CreateUser($email: String!, $name: String) {
					createUser(email: $email, name: $name) {
						id
						email
						name
						createdAt
					}
				}
			`;

			const data = await graphqlRequest<{ createUser: User }>(mutation, {
				email: input.email,
				name: input.name,
			});

			return data.createUser;
		}),

	// 获取所有用户
	getUsers: publicProcedure.query(async () => {
		const query = `
			query GetUsers {
				users {
					id
					email
					name
					createdAt
				}
			}
		`;

		const data = await graphqlRequest<{ users: User[] }>(query);
		return data.users;
	}),

	// 获取单个用户
	getUser: publicProcedure
		.input(z.object({ id: z.number() }))
		.query(async ({ input }) => {
			const query = `
				query GetUser($id: Int!) {
					user(id: $id) {
						id
						email
						name
						createdAt
					}
				}
			`;

			const data = await graphqlRequest<{ user: User }>(query, { id: input.id });
			return data.user;
		}),

	// 更新用户
	updateUser: publicProcedure
		.input(
			z.object({
				id: z.number(),
				email: z.string().email().optional(),
				name: z.string().optional(),
			})
		)
		.mutation(async ({ input }) => {
			const mutation = `
				mutation UpdateUser($updateUserInput: UpdateUserInput!) {
					updateUser(updateUserInput: $updateUserInput) {
						id
						email
						name
						createdAt
					}
				}
			`;

			const data = await graphqlRequest<{ updateUser: User }>(mutation, {
				updateUserInput: {
					id: input.id,
					email: input.email,
					name: input.name,
				},
			});

			return data.updateUser;
		}),

	// 删除用户
	deleteUser: publicProcedure
		.input(z.object({ id: z.number() }))
		.mutation(async ({ input }) => {
			const mutation = `
				mutation RemoveUser($id: Int!) {
					removeUser(id: $id) {
						id
						email
						name
						createdAt
					}
				}
			`;

			const data = await graphqlRequest<{ removeUser: User }>(mutation, {
				id: input.id,
			});

			return data.removeUser;
		}),
});
