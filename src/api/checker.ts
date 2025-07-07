import axios from 'axios';
import { createHash } from 'crypto';

import { DB_NAME, ORDER_STATUSES } from '@/constants/checker';
import { DatabaseService } from '@/lib/db';
import type { ApiResponse } from '@/types/api';
import type {
	Order,
	OrderApiResponse,
	UserBaseInfo,
} from '@/types/api/checker';

async function fetchUserBaseInfo(
	cookie: string,
	csrf: string,
): Promise<UserBaseInfo> {
	const resp = await axios.get<ApiResponse<UserBaseInfo>>(
		'/api/checker/user-base-info',
		{
			headers: {
				'x-cookie': cookie,
				'x-csrftoken': csrf,
			},
		},
	);
	if (resp.status !== 200 || resp.data.status !== 200 || !resp.data.data)
		throw new Error(resp.data.message || resp.statusText);

	return resp.data.data;
}

async function getUserIdHash(cookie: string, csrf: string): Promise<string> {
	const db = new DatabaseService(DB_NAME, 'userIdHash');
	const cacheKey = [
		createHash('sha256').update(cookie).digest('hex'),
		createHash('sha256').update(csrf).digest('hex'),
	].join('-');
	const cached = await db.get<{ userIdHash: string }>(cacheKey);
	if (cached) return cached.userIdHash;

	const userBaseInfo = await fetchUserBaseInfo(cookie, csrf);
	const userIdHash = createHash('sha256')
		.update(userBaseInfo.userId)
		.digest('hex');
	await db.put(cacheKey, { userIdHash });
	return userIdHash;
}

async function fetchOrders(
	cookie: string,
	csrf: string,
	cachedCount: number,
): Promise<Order[]> {
	let page = 1;
	const accumulator: Order[] = [];

	while (true) {
		const resp = await axios.get<OrderApiResponse>(
			'/api/checker/order-history',
			{
				params: {
					orderStatus: ORDER_STATUSES.map(item => item.value).join(','),
					limit: 2000,
					page,
				},
				headers: {
					'x-cookie': cookie,
					'x-csrftoken': csrf,
				},
			},
		);

		if (resp.status !== 200 || resp.data.status !== 200 || !resp.data.data)
			throw new Error(resp.data.message || resp.statusText);

		if (resp.data.total === cachedCount) return [];

		accumulator.push(...resp.data.data);
		if (accumulator.length === resp.data.total) return accumulator;
		page++;
	}
}

export async function getOrders(
	cookie: string,
	csrf: string,
): Promise<Order[]> {
	try {
		const id = await getUserIdHash(cookie, csrf);
		const db = new DatabaseService(DB_NAME, 'orderHistory');
		const cached = await db.get<{ orders: Order[] }>(id);

		const orders = await fetchOrders(cookie, csrf, cached?.orders?.length || 0);
		if (orders.length === 0) return cached?.orders || [];
		else {
			await db.put(id, {
				orders,
				id,
			});
			return orders;
		}
	} catch (error) {
		console.error('Error in getOrderHistory:', error);
		return [];
	}
}
