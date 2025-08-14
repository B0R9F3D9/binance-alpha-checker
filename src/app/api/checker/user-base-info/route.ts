import axios, { AxiosError } from 'axios';
import { HttpsProxyAgent } from 'https-proxy-agent';
import { type NextRequest, NextResponse } from 'next/server';
import { SocksProxyAgent } from 'socks-proxy-agent';

import type { ApiResponse, BinanceResponse } from '@/types/api';
import type { UserBaseInfo } from '@/types/api/checker';

export async function GET(
	req: NextRequest,
): Promise<NextResponse<ApiResponse<UserBaseInfo>>> {
	try {
		const headers = req.headers;
		const cookie = headers.get('x-cookie');
		const csrftoken = headers.get('x-csrftoken');
		const proxy = headers.get('x-proxy');
		const agent = proxy
			? proxy.startsWith('socks')
				? new SocksProxyAgent(proxy)
				: new HttpsProxyAgent(proxy)
			: null;

		const resp = await axios.get<BinanceResponse<UserBaseInfo>>(
			'https://www.binance.com/bapi/accounts/v1/private/account/get-user-base-info',
			{
				headers: {
					clienttype: 'web',
					csrftoken,
					Cookie: cookie,
				},
				httpsAgent: agent,
				httpAgent: agent,
			},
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
