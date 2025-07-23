import type { DateRange } from 'react-day-picker';
import z from 'zod';

import type { Order } from '@/types/api/checker';
import { OrderResponseSchema, OrderSchema } from '@/types/api/checker';
import type { Fee, Token } from '@/types/api/token';
import type { CheckerOrder, CheckerStats, OrderStatus } from '@/types/checker';

// function calculateOrderSlippage(orders: CheckerOrder[]): number {
// 	// HOTFIX: remove one-side orders
// 	if (
// 		orders.every(order => order.side === 'BUY') ||
// 		orders.every(order => order.side === 'SELL')
// 	)
// 		return 0;

// 	// HOTFIX: remove latest order if previous order is older than 3 days
// 	if (orders[0].time > orders[1].time + 3 * 24 * 60 * 60 * 1000) orders.shift();

// 	let slippage = 0;
// 	for (const order of orders) {
// 		if (order.side === 'BUY') slippage -= order.volume;
// 		else slippage += order.volume;
// 	}
// 	return slippage;
// }

export function processOrders(orders: CheckerOrder[]): CheckerStats {
	const result: CheckerStats = {
		tokens: [],
		orders,
		volume: 0,
		fee: 0,
		// slippage: 0,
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
				// slippage: 0,
				orders: [order],
			});
		}

		result.volume += order.volume;
		result.fee += order.fee;
	}

	// for (const token of result.tokens) {
	// 	token.slippage = calculateOrderSlippage(token.orders);
	// 	result.slippage += token.slippage;
	// }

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
