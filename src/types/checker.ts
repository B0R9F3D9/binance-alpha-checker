export interface CheckerStats {
	tokens: CheckerToken[];
	orders: CheckerOrder[];
	volume: number;
	fee: number;
	// slippage: number;
}

export interface CheckerToken {
	symbol: string;
	tokenIcon: string;
	chainIcon: string;
	volume: number;
	// slippage: number;
	fee: number;
	orders: CheckerOrder[];
}

export interface CheckerOrder {
	symbol: string;
	tokenIcon: string;
	chainIcon: string;
	side: 'BUY' | 'SELL';
	price: string;
	quantity: string;
	volume: number;
	fee: number;
	time: number;
	status: OrderStatus;
}

export type OrderStatus =
	| 'FILLED'
	| 'PARTIALLY_FILLED'
	| 'EXPIRED'
	| 'CANCELED'
	| 'REJECTED';

export type InputType = 'MANUAL' | 'FILE';
