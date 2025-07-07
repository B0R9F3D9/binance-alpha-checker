import { useCallback, useMemo, useState } from 'react';
import type { DateRange } from 'react-day-picker';

import { getOrders } from '@/api/checker';
import { getFee, getTokens } from '@/api/token';
import { DB_NAME, INPUT_TYPES, ORDER_STATUSES } from '@/constants/checker';
import {
	filterOrders,
	formatOrders,
	parseOrdersFile,
	processOrders,
} from '@/lib/utils/checker';
import type { Fee } from '@/types/api/token';
import type { InputType, OrderStatus } from '@/types/checker';
import type { CheckerOrder } from '@/types/checker';

export function useCheckerData() {
	const [isLoading, setIsLoading] = useState(false);

	const [inputType, setInputType] = useState<InputType>(INPUT_TYPES.MANUAL);
	const [cookie, setCookie] = useState('');
	const [csrf, setCsrf] = useState('');
	const [file, setFile] = useState<File | null>(null);

	const [tokenFilter, setTokenFilter] = useState<Record<string, boolean>>({});
	const [statusFilter, setStatusFilter] = useState<
		Record<OrderStatus, boolean>
	>(
		ORDER_STATUSES.reduce(
			(acc, status) => ({ ...acc, [status.value]: true }),
			{},
		) as Record<OrderStatus, boolean>,
	);
	const [dateFilter, setDateFilter] = useState<DateRange | undefined>(
		undefined,
	);
	const [orders, setOrders] = useState<CheckerOrder[]>([]);

	const toggleStatusFilter = useCallback((status: OrderStatus) => {
		setStatusFilter(prev => ({
			...prev,
			[status]: !prev[status],
		}));
	}, []);

	const toggleAllStatusFilter = useCallback(() => {
		const allChecked = Object.values(statusFilter).every(Boolean);
		const newFilter = Object.fromEntries(
			Object.keys(statusFilter).map(key => [key, !allChecked]),
		) as Record<OrderStatus, boolean>;
		setStatusFilter(newFilter);
	}, [statusFilter]);

	const toggleTokenFilter = useCallback((token: string) => {
		setTokenFilter(prev => ({
			...prev,
			[token]: !prev[token],
		}));
	}, []);

	const toggleAllTokenFilter = useCallback(() => {
		const allChecked = Object.values(tokenFilter).every(Boolean);
		const newFilter = Object.fromEntries(
			Object.keys(tokenFilter).map(key => [key, !allChecked]),
		);
		setTokenFilter(newFilter);
	}, [tokenFilter]);

	const stats = useMemo(() => {
		if (!orders.length) return null;

		orders.forEach(order => {
			if (tokenFilter[order.symbol] == undefined)
				setTokenFilter(prev => ({
					...prev,
					[order.symbol]: true,
				}));
		});

		return processOrders(
			filterOrders(orders, statusFilter, tokenFilter, dateFilter),
		);
	}, [orders, tokenFilter, statusFilter, dateFilter]);

	const handleCheckData = useCallback(async () => {
		if (isLoading) return;

		setIsLoading(true);
		try {
			if (inputType === INPUT_TYPES.MANUAL && (!cookie || !csrf))
				throw new Error('No cookie or csrf');
			else if (inputType === INPUT_TYPES.FILE && !file)
				throw new Error('No file');

			const [orders, tokens] = await Promise.all([
				inputType === INPUT_TYPES.FILE && file
					? parseOrdersFile(file)
					: getOrders(cookie, csrf),
				getTokens(),
			]);
			const fee = Object.fromEntries(
				await Promise.all(
					[...new Set(orders.map(order => order.symbol))].map(
						async symbol => [symbol, await getFee(symbol)] as [string, Fee],
					),
				),
			) as Record<string, Fee>;
			const tokensMap = Object.fromEntries(
				tokens.map(token => [token.alphaId, token]),
			);

			setOrders(formatOrders(orders, tokensMap, fee));
		} catch (err) {
			console.error('Error in checkData:', err);
		} finally {
			setIsLoading(false);
		}
	}, [inputType, cookie, csrf, file, isLoading]);

	const handleClearDatabase = useCallback(async () => {
		setIsLoading(true);
		try {
			if (!confirm('Are you sure you want to clear the database?')) return;
			const request = indexedDB.deleteDatabase(DB_NAME);

			await new Promise((resolve, reject) => {
				request.onsuccess = resolve;
				request.onerror = reject;
				request.onblocked = () => reject(new Error('Database is blocked'));
			});

			alert('Database cleared successfully');
		} catch (error) {
			console.error('Failed to clear database:', error);
			alert('Failed to clear database');
		} finally {
			setIsLoading(false);
			setOrders([]);
			setTokenFilter({});
		}
	}, []);

	return {
		input: {
			inputType,
			setInputType,
			cookie,
			setCookie,
			csrf,
			setCsrf,
			file,
			setFile,
		},
		filters: {
			tokenFilter,
			setTokenFilter,
			toggleTokenFilter,
			toggleAllTokenFilter,
			statusFilter,
			toggleStatusFilter,
			toggleAllStatusFilter,
			dateFilter,
			setDateFilter,
		},
		stats,
		isLoading,
		handleCheckData,
		handleClearDatabase,
	};
}
