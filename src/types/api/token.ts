export interface Token {
	alphaId: string;
	canTransfer: boolean;
	chainId: string;
	chainIconUrl: string;
	chainName: string;
	circulatingSupply: string;
	contractAddress: string;
	decimals: number;
	denomination: number;
	fdv: string;
	holders: string;
	hotTag: boolean;
	iconUrl: string;
	liquidity: string;
	listingCex: boolean;
	marketCap: string;
	name: string;
	offline: boolean;
	offsell: boolean;
	onlineAirdrop: boolean;
	onlineTge: boolean;
	percentChange24h: string;
	price: string;
	priceHigh24h: string;
	priceLow24h: string;
	symbol: string;
	tokenId: string;
	totalSupply: string;
	tradeDecimal: number;
	volume24h: string;
}

export interface Fee {
	buyerCommission: number;
	sellerCommission: number;
}
