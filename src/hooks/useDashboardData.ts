import { useCallback, useEffect, useState } from 'react';
import { DateRange } from 'react-day-picker';

import { getTokens, getVolume } from '@/api/token';
import { DATE_RANGES } from '@/constants/dashboard';
import { DB_NAME } from '@/constants/token';
import { Token } from '@/types/api/token';
import { DashboardStats } from '@/types/dashboard';

export function useDashboardData() {
	const [stats, setStats] = useState<DashboardStats>([]);
	const [dateFilter, setDateFilter] = useState<DateRange | undefined>(
		DATE_RANGES[0],
	);
	const [tokens, setTokens] = useState<Token[]>([]);
	const [selectedTokens, setSelectedTokens] = useState<Token[]>([]);
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		setIsLoading(true);
		getTokens()
			.then(tokens => {
				setTokens(tokens.filter(token => !token.offline));
			})
			.catch(error => {
				console.error('Error in getTokens:', error);
			})
			.finally(() => {
				setIsLoading(false);
			});
	}, []);

	useEffect(() => {
		if (selectedTokens.length === 0) return;

		const startTime = new Date(dateFilter?.from || 0).setUTCHours(23, 59, 59);
		const endTime = new Date(dateFilter?.to || Date.now()).setUTCHours(
			23,
			59,
			59,
		);

		const tokensToFetch = selectedTokens.filter(
			token => !stats.some(data => data.token.symbol === token.symbol),
		);
		console.log({ tokensToFetch });
		if (tokensToFetch.length === 0) return;

		setIsLoading(true);
		Promise.all(
			tokensToFetch.map(token =>
				getVolume(token.alphaId, startTime, endTime).then(volume => ({
					token,
					volume,
				})),
			),
		)
			.then(newData => {
				setStats(prev => [...prev, ...newData]);
			})
			.catch(err => console.error(err))
			.finally(() => setIsLoading(false));
	}, [selectedTokens, dateFilter, stats]);

	const handleRecheck = useCallback(async () => {
		const startTime = new Date(dateFilter?.from || 0).setUTCHours(23, 59, 59);
		const endTime = new Date(dateFilter?.to || Date.now()).setUTCHours(
			23,
			59,
			59,
		);

		setIsLoading(true);
		try {
			const volumes = await Promise.all(
				selectedTokens.map(token =>
					getVolume(token.alphaId, startTime, endTime),
				),
			);
			setStats(
				selectedTokens.map((token, index) => ({
					token,
					volume: volumes[index],
				})),
			);
		} catch (error) {
			console.error('Error in recheck:', error);
		} finally {
			setIsLoading(false);
		}
	}, [selectedTokens, dateFilter]);

	const toggleTokenSelection = useCallback((token: Token) => {
		setSelectedTokens(prevTokens =>
			prevTokens.includes(token)
				? prevTokens.filter(t => t !== token)
				: [...prevTokens, token],
		);
		setStats(prevData =>
			prevData.filter(data => data.token.symbol !== token.symbol),
		);
	}, []);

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
			setStats([]);
			setSelectedTokens([]);
			setDateFilter(DATE_RANGES[0]);
		}
	}, []);

	useEffect(() => {
		if (dateFilter?.from && dateFilter?.to) handleRecheck();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [dateFilter]);

	return {
		tokens,
		selectedTokens,
		toggleTokenSelection,
		dateFilter,
		setDateFilter,
		stats,
		handleClearDatabase,
		handleRecheck,
		isLoading,
	};
}
