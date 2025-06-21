export interface ApiResponse<T> {
	data: T | null;
	status: number;
	message: string;
}

export interface BinanceResponse<T> {
	code: string;
	message: string | null;
	messageDetail: string | null;
	data: T | null;
	success: boolean;
}
