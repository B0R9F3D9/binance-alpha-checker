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
