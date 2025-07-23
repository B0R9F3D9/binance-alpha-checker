import axios from 'axios';

import { DB_NAME } from '@/constants/token';
import { DatabaseService } from '@/lib/db';
import type { ApiResponse } from '@/types/api';
import type { Fee, Token } from '@/types/api/token';

async function fetchTokens(): Promise<Token[]> {
	const resp = await axios.get<ApiResponse<Token[]>>('/api/token/list');
	if (resp.status !== 200 || resp.data.status !== 200 || !resp.data.data)
		throw new Error(resp.data.message || resp.statusText);

	return resp.data.data;
}

export async function getTokens(): Promise<Token[]> {
	try {
		const db = new DatabaseService(DB_NAME, 'list');
		const cached = await db.get<{ tokens: Token[]; timestamp: number }>('list');
		if (cached && cached.timestamp > new Date().getTime() - 60 * 60 * 1000)
			return cached.tokens;

		const tokens = await fetchTokens();
		await db.put('list', {
			tokens,
			timestamp: new Date().getTime(),
			id: 'list',
		});
		return tokens;
	} catch (error) {
		console.error('Error in getTokens:', error);
		return [];
	}
}

async function fetchFee(symbol: string): Promise<Fee> {
	const resp = await axios.get<ApiResponse<Fee>>(
		`/api/token/fee?symbol=${symbol}`,
	);
	if (resp.status !== 200 || resp.data.status !== 200 || !resp.data.data)
		throw new Error(resp.data.message || resp.statusText);

	return resp.data.data;
}

export async function getFee(symbol: string): Promise<Fee> {
	try {
		const db = new DatabaseService(DB_NAME, 'fee');
		const cached = await db.get<{ fee: Fee; timestamp: number }>(symbol);
		if (cached && cached.timestamp > new Date().getTime() - 24 * 60 * 60 * 1000)
			return cached.fee;

		const fee = await fetchFee(symbol);
		await db.put(symbol, {
			fee,
			timestamp: new Date().getTime(),
			id: symbol,
		});
		return fee;
	} catch (error) {
		console.error('Error in getFee:', error);
		return { buyerCommission: 0, sellerCommission: 0 };
	}
}
