import axios, { AxiosError } from 'axios';
import { NextResponse } from 'next/server';

import type { ApiResponse, BinanceResponse } from '@/types/api';
import type { Token } from '@/types/api/checker';

export async function GET(): Promise<NextResponse<ApiResponse<Token[]>>> {
	try {
		const resp = await axios.get<BinanceResponse<Token[]>>(
			'https://www.binance.com/bapi/defi/v1/public/wallet-direct/buw/wallet/cex/alpha/all/token/list',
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
