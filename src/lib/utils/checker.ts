import type { DateRange } from 'react-day-picker';

import type { Order } from '@/types/api/checker';
import type { Fee, Token } from '@/types/api/token';
import type { CheckerOrder, CheckerStats, OrderStatus } from '@/types/checker';

export function processOrders(orders: CheckerOrder[]): CheckerStats {
	const result: CheckerStats = {
		tokens: [],
		orders,
		volume: 0,
		fee: 0,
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
				orders: [order],
			});
		}

		result.volume += order.volume;
		result.fee += order.fee;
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
