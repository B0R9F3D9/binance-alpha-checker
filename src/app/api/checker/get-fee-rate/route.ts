import axios, { AxiosError } from 'axios';
import { type NextRequest, NextResponse } from 'next/server';

import type { ApiResponse, BinanceResponse } from '@/types/api';
import type { Fee } from '@/types/api/checker';

export async function GET(
	req: NextRequest,
): Promise<NextResponse<ApiResponse<Fee>>> {
	try {
		const params = req.nextUrl.searchParams;
		const symbol = params.get('symbol');
		if (!symbol) {
			return NextResponse.json({
				status: 400,
				message: 'symbol not found',
				data: null,
			});
		}

		const resp = await axios.get<BinanceResponse<Fee>>(
			`https://www.binance.com/bapi/defi/v1/public/alpha-trade/get-fee-rate?symbol=${symbol}`,
		);

		if (!resp.data.success || resp.data.code !== '000000') {
			return NextResponse.json({
				status: 400,
				message: resp.data.message + ' ' + (resp.data?.messageDetail || ''),
				data: null,
			});
		}

		return NextResponse.json({
			status: 200,
			data: resp.data.data,
			message: '',
		});
	} catch (error) {
		if (error instanceof AxiosError) {
			const status = error.response?.status || 500;
			const message = error.response?.data?.message || error.message;
			return NextResponse.json({ status, message, data: null });
		}
		return NextResponse.json({
			status: 500,
			message: (error as Error).message,
			data: null,
		});
	}
}
