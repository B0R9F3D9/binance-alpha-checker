import type { DateRange } from 'react-day-picker';
import z from 'zod';

import type { Fee, Order, OrderStatus, Token } from '@/types/api';
import { OrderResponseSchema, OrderSchema } from '@/types/api';
import type { CheckerOrder, CheckerStats } from '@/types/checker';

// export function processOrders(
// 	orders: Order[],
// 	tokens: Token[],
// 	feeData: Record<string, Fee>,
// 	statusFilter: OrderStatus[],
// 	tokenFilter: string[],
// 	dateFilter: DateRange | undefined,
// ): CheckerStats {
// 	const result: CheckerStats = {
// 		tokens: [],
// 		orders: [],
// 		volume: 0,
// 		fee: 0,
// 		slippage: 0,
// 	};
// 	const dateFrom = new Date(dateFilter?.from || 0).setUTCHours(23, 59, 59);
// 	const dateTo = new Date(dateFilter?.to || Date.now()).setUTCHours(23, 59, 59);

// 	for (const order of orders) {
// 		if (statusFilter.length && !statusFilter.includes(order.status)) continue;
// 		if (order.time < dateFrom || order.time > dateTo) continue;

// 		const tokenData = tokens.find(t => t.alphaId === order.baseAsset);
// 		if (!tokenData) {
// 			console.error('Token not found, order:', order);
// 			continue;
// 		}

// 		if (tokenFilter.length && !tokenFilter.includes(tokenData.symbol)) continue;

// 		const quantity =
// 			order.executedQty !== '0' ? order.executedQty : order.origQty;
// 		const price = order.avgPrice !== '0' ? order.avgPrice : order.price;
// 		const volume = Number(order.cumQuote);
// 		const fee =
// 			-(volume / 100 / 100 / 100) *
// 			(order.side === 'BUY'
// 				? feeData[order.symbol].buyerCommission
// 				: feeData[order.symbol].sellerCommission);
// 		const orderData: CheckerOrder = {
// 			symbol: tokenData.symbol,
// 			tokenIcon: tokenData.iconUrl,
// 			chainIcon: tokenData.chainIconUrl,
// 			status: order.status,
// 			side: order.side,
// 			price,
// 			quantity,
// 			volume,
// 			time: order.time,
// 		};

// 		const token = result.tokens.find(t => t.symbol === tokenData.symbol);
// 		if (token) {
// 			token.orders.push(orderData);
// 			token.volume += volume;
// 			token.fee += fee;
// 		} else {
// 			result.tokens.push({
// 				symbol: tokenData.symbol,
// 				tokenIcon: tokenData.iconUrl,
// 				chainIcon: tokenData.chainIconUrl,
// 				volume,
// 				fee,
// 				slippage: 0,
// 				orders: [orderData],
// 			});
// 		}

// 		result.orders.push(orderData);
// 		result.volume += volume;
// 		result.fee += fee;
// 	}

// 	for (const token of result.tokens) {
// 		// HOTFIX: remove solo orders
// 		if (token.orders.length < 2) continue;
// 		// HOTFIX: remove one-side orders
// 		if (
// 			token.orders.every(order => order.side === 'BUY') ||
// 			token.orders.every(order => order.side === 'SELL')
// 		)
// 			continue;
// 		// HOTFIX: remove latest order if previous order is older than 5 days
// 		if (
// 			token.orders[0].side === 'SELL' &&
// 			token.orders[0].time > token.orders[1].time + 5 * 24 * 60 * 60 * 1000
// 		)
// 			token.orders.shift();

// 		for (const order of token.orders) {
// 			if (order.side === 'BUY') token.slippage -= order.volume;
// 			else token.slippage += order.volume;
// 		}

// 		result.slippage += token.slippage;
// 	}

// 	return result;
// }

function calculateOrderSlippage(orders: CheckerOrder[]): number {
	// HOTFIX: remove one-side orders
	if (
		orders.every(order => order.side === 'BUY') ||
		orders.every(order => order.side === 'SELL')
	)
		return 0;

	// HOTFIX: remove latest order if previous order is older than 3 days
	if (orders[0].time > orders[1].time + 3 * 24 * 60 * 60 * 1000) orders.shift();

	let slippage = 0;
	for (const order of orders) {
		if (order.side === 'BUY') slippage -= order.volume;
		else slippage += order.volume;
	}
	return slippage;
}

export function processOrders(orders: CheckerOrder[]): CheckerStats {
	const result: CheckerStats = {
		tokens: [],
		orders,
		volume: 0,
		fee: 0,
		slippage: 0,
	};

	for (const order of orders) {
		const token = result.tokens.find(t => t.symbol === order.symbol);
		if (token) {
			token.orders.push(order);
			token.volume += order.volume;
			token.fee += order.fee;
		} else {
			result.tokens.push({
				symbol: order.symbol,
				tokenIcon: order.tokenIcon,
				chainIcon: order.chainIcon,
				volume: order.volume,
				fee: order.fee,
				slippage: 0,
				orders: [order],
			});
		}

		result.volume += order.volume;
		result.fee += order.fee;
	}

	for (const token of result.tokens) {
		token.slippage = calculateOrderSlippage(token.orders);
		result.slippage += token.slippage;
	}

	return result;
}

export function filterOrders(
	orders: CheckerOrder[],
	statusFilter: Record<OrderStatus, boolean>,
	tokenFilter: Record<string, boolean>,
	dateFilter: DateRange | undefined,
): CheckerOrder[] {
	const fromTime = new Date(dateFilter?.from || 0).setUTCHours(23, 59, 59, 999);
	const toTime = new Date(dateFilter?.to || Date.now()).setUTCHours(23, 59, 59);

	return orders.filter(order => {
		return (
			statusFilter[order.status] !== false &&
			order.time >= fromTime &&
			order.time <= toTime &&
			tokenFilter[order.symbol] !== false
		);
	});
}

export function formatOrders(
	orders: Order[],
	tokenData: Record<string, Token>,
	feeData: Record<string, Fee>,
): CheckerOrder[] {
	return orders.map(order => {
		const token = tokenData[order.baseAsset];
		const quantity =
			order.executedQty !== '0' ? order.executedQty : order.origQty;
		const price = order.avgPrice !== '0' ? order.avgPrice : order.price;
		const volume = Number(order.cumQuote);
		const fee =
			-(volume / 1000000) *
			(order.side === 'BUY'
				? feeData[order.symbol].buyerCommission
				: feeData[order.symbol].sellerCommission);

		return {
			symbol: token.symbol,
			tokenIcon: token.iconUrl,
			chainIcon: token.chainIconUrl,
			status: order.status,
			side: order.side,
			price,
			quantity,
			volume,
			fee,
			time: order.time,
		};
	});
}

export async function parseOrdersFile(file: File): Promise<Order[]> {
	const fileContent = await file.text();
	const parsedData = JSON.parse(fileContent);

	const orderResult = z.array(OrderSchema).safeParse(parsedData);
	const responseResult = OrderResponseSchema.safeParse(parsedData);

	if (orderResult.success) {
		return orderResult.data;
	} else if (responseResult.success) {
		return responseResult.data.data;
	} else {
		console.error(
			'Error in parseOrders',
			'Order:',
			orderResult.error,
			'Response:',
			responseResult.error,
		);
		return [];
	}
}

export function formatDateRange(dateRange: DateRange | undefined): string {
	if (!dateRange?.from || !dateRange?.to) return 'All Time';
	const from = dateRange.from.toLocaleDateString('en-US', {
		month: '2-digit',
		day: '2-digit',
	});
	const to = dateRange.to.toLocaleDateString('en-US', {
		month: '2-digit',
		day: '2-digit',
	});
	return `${from} - ${to}`;
}
