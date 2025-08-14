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
	proxy: string,
): Promise<UserBaseInfo> {
	const resp = await axios.get<ApiResponse<UserBaseInfo>>(
		'/api/checker/user-base-info',
		{
			headers: {
				'x-cookie': cookie,
				'x-csrftoken': csrf,
				'x-proxy': proxy,
			},
		},
	);
	if (resp.status !== 200 || resp.data.status !== 200 || !resp.data.data)
		throw new Error(resp.data.message || resp.statusText);

	return resp.data.data;
}

async function getUserIdHash(
	cookie: string,
	csrf: string,
	proxy: string,
): Promise<string> {
	const db = new DatabaseService(DB_NAME, 'userIdHash');
	const cacheKey = [
		createHash('sha256').update(cookie).digest('hex'),
		createHash('sha256').update(csrf).digest('hex'),
	].join('-');
	const cached = await db.get<{ userIdHash: string }>(cacheKey);
	if (cached) return cached.userIdHash;

	const userBaseInfo = await fetchUserBaseInfo(cookie, csrf, proxy);
	const userIdHash = createHash('sha256')
		.update(userBaseInfo.userId)
		.digest('hex');
	await db.put(cacheKey, { userIdHash });
	return userIdHash;
}

async function fetchOrders(
	cookie: string,
	csrf: string,
	proxy: string,
	lastCachedOrderId?: string,
): Promise<Order[]> {
	let page = 1;
	const accumulator: Order[] = [];

	while (true) {
		const resp = await axios.get<OrderApiResponse>(
			'/api/checker/order-history',
			{
				params: {
					orderStatus: ORDER_STATUSES.map(item => item.value).join(','),
					limit: 100,
					page,
				},
				headers: {
					'x-cookie': cookie,
					'x-csrftoken': csrf,
					'x-proxy': proxy,
				},
			},
		);

		if (resp.status !== 200 || resp.data.status !== 200 || !resp.data.data)
			throw new Error(resp.data.message || resp.statusText);

		for (const order of resp.data.data) {
			if (lastCachedOrderId && order.orderId === lastCachedOrderId)
				return accumulator;
			accumulator.push(order);
		}

		if (accumulator.length === resp.data.total || resp.data.data.length === 0) {
			return accumulator;
		}

		page++;
	}
}

export async function getOrders(
	cookie: string,
	csrf: string,
	proxy: string,
): Promise<Order[]> {
	try {
		const id = await getUserIdHash(cookie, csrf, proxy);
		const db = new DatabaseService(DB_NAME, 'orderHistory');
		const cachedOrders = (await db.get<{ orders: Order[] }>(id))?.orders || [];

		const newOrders = await fetchOrders(
			cookie,
			csrf,
			proxy,
			cachedOrders[0]?.orderId,
		);
		if (newOrders.length === 0) return cachedOrders;
		else {
			const orders = [...newOrders, ...cachedOrders];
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
