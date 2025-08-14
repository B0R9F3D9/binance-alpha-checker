import axios, { AxiosError } from 'axios';
import { HttpsProxyAgent } from 'https-proxy-agent';
import { type NextRequest, NextResponse } from 'next/server';
import { SocksProxyAgent } from 'socks-proxy-agent';

import type {
	OrderApiResponse,
	OrderBinanceResponse,
} from '@/types/api/checker';

export async function GET(
	req: NextRequest,
): Promise<NextResponse<OrderApiResponse>> {
	try {
		const params = req.nextUrl.searchParams;
		const orderStatus = params.get('orderStatus');
		const startTime = Number(params.get('startTime') || 0);
		const endTime = Number(params.get('endTime') || new Date().getTime());
		const limit = Number(params.get('limit') || 1000);
		const page = Number(params.get('page') || 1);

		const headers = req.headers;
		const cookie = headers.get('x-cookie');
		const csrftoken = headers.get('x-csrftoken');
		const proxy = headers.get('x-proxy');
		const agent = proxy
			? proxy.startsWith('socks')
				? new SocksProxyAgent(proxy)
				: new HttpsProxyAgent(proxy)
			: null;

		if (!cookie || !csrftoken) {
			return NextResponse.json({
				status: 400,
				message: 'Cookie or csrftoken not found',
				data: null,
				total: 0,
			});
		}

		const resp = await axios.get<OrderBinanceResponse>(
			'https://www.binance.com/bapi/defi/v1/private/alpha-trade/order/get-order-history-web',
			{
				params: {
					page,
					rows: limit,
					orderStatus: orderStatus,
					startTime,
					endTime,
				},
				headers: {
					clienttype: 'web',
					csrftoken,
					Cookie: cookie,
				},
				httpAgent: agent,
				httpsAgent: agent,
			},
		);

		if (!resp.data.success || resp.data.code !== '000000') {
			return NextResponse.json({
				status: 400,
				message: resp.data.message + ' ' + (resp.data?.messageDetail || ''),
				data: null,
				total: 0,
			});
		}

		return NextResponse.json({
			status: 200,
			data: resp.data.data,
			total: resp.data.total,
			message: '',
		});
	} catch (error) {
		if (error instanceof AxiosError) {
			const status = error.response?.status || 500;
			const message = error.response?.data?.message || error.message;
			return NextResponse.json({ status, message, data: null, total: 0 });
		}
		return NextResponse.json({
			status: 500,
			message: (error as Error).message,
			data: null,
			total: 0,
		});
	}
}
