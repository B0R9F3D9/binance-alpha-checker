import z from 'zod';

import { ORDER_STATUSES } from '@/constants/checker';
import { ApiResponse, BinanceResponse } from '@/types/api';
import { OrderStatus } from '@/types/checker';

export interface Order {
	orderId: string;
	symbol: string;
	status: OrderStatus;
	clientOrderId: string;
	price: string;
	avgPrice: string;
	origQty: string;
	executedQty: string;
	cumQuote: string;
	timeInForce: string;
	type: string;
	side: 'BUY' | 'SELL';
	stopPrice: string;
	origType: string;
	time: number;
	updateTime: number;
	orderListId: string;
	pageId: string;
	baseAsset: string;
	quoteAsset: string;
}

export interface OrderApiResponse extends ApiResponse<Order[]> {
	total: number;
}

export interface OrderBinanceResponse extends BinanceResponse<Order[]> {
	total: number;
}

export type UserBaseInfo = {
	userId: string;
	email: string;
	mobileNo: string;
	mobileCode: string;
	level: number;
	mobileSecurity: boolean;
	gauth: boolean;
	tradeLevel: number;
	commissionStatus: number;
	isPortfolioMarginRetailUser: boolean;
	bindEmail: boolean;
	mobileUser: boolean;
	parentUser: boolean;
	assetSubAccount: boolean;
	noEmailSubUser: boolean;
	signedLVTRiskAgreement: boolean;
	commonMerchantSubUser: boolean;
	enterpriseRoleUser: boolean;
	enterpriseAccount: boolean;
	subUser: boolean;
};

export const OrderSchema = z.object({
	orderId: z.string(),
	symbol: z.string(),
	status: z.enum(
		ORDER_STATUSES.map(order => order.value) as [OrderStatus, ...OrderStatus[]],
	),
	clientOrderId: z.string(),
	price: z.string(),
	avgPrice: z.string(),
	origQty: z.string(),
	executedQty: z.string(),
	cumQuote: z.string(),
	timeInForce: z.string(),
	type: z.string(),
	side: z.enum(['BUY', 'SELL']),
	stopPrice: z.string(),
	origType: z.string(),
	time: z.number(),
	updateTime: z.number(),
	orderListId: z.string(),
	pageId: z.string(),
	baseAsset: z.string(),
	quoteAsset: z.string(),
});

export const OrderResponseSchema = z.object({
	code: z.string(),
	data: z.array(OrderSchema),
	message: z.string().nullable(),
	messageDetail: z.string().nullable(),
	success: z.boolean(),
	total: z.number(),
});
