'use client';

import { Loader2, Trash } from 'lucide-react';

import { AuthInput } from '@/components/Checker/AuthInput';
import { ORDERS_COLUMNS } from '@/components/Checker/OrdersColumns';
import { CheckerStats } from '@/components/Checker/Stats';
import { StatusFilter } from '@/components/Checker/StatusFilter';
import { TokenFilter } from '@/components/Checker/TokenFilter';
import { TOKENS_COLUMNS } from '@/components/Checker/TokensColumns';
import { DataTable } from '@/components/DataTable';
import { DateFilter } from '@/components/DateFilter';
import { Button } from '@/components/ui/button';
import { DATE_RANGES } from '@/constants/checker';
import { useCheckerData } from '@/hooks/useCheckerData';

export default function Checker() {
	const {
		input,
		filters,
		stats,
		isLoading,
		handleCheckData,
		handleClearDatabase,
	} = useCheckerData();

	return (
		<main className="p-6 flex justify-center">
			<div className="w-full max-w-4xl rounded-xl shadow-xl p-6 flex flex-col gap-4 dark:border dark:border-secondary">
				<h1 className="text-2xl mx-auto font-medium">Checker</h1>

				<AuthInput
					label="cookie"
					value={input.cookie}
					onChange={input.setCookie}
					disabled={isLoading}
					helpVideo="/cookie.mp4"
				/>
				<AuthInput
					label="CSRF"
					value={input.csrf}
					onChange={input.setCsrf}
					disabled={isLoading}
					helpVideo="/csrf.mp4"
				/>
				<AuthInput
					label="proxy"
					value={input.proxy}
					onChange={input.setProxy}
					disabled={isLoading}
					helpVideo="/proxy.mp4"
				/>

				<StatusFilter
					statusFilter={filters.statusFilter}
					toggleStatusFilter={filters.toggleStatusFilter}
					toggleAllStatusFilter={filters.toggleAllStatusFilter}
					disabled={isLoading}
				/>

				<TokenFilter
					tokenFilter={filters.tokenFilter}
					toggleTokenFilter={filters.toggleTokenFilter}
					toggleAllTokenFilter={filters.toggleAllTokenFilter}
					disabled={isLoading}
				/>

				<DateFilter
					dateFilter={filters.dateFilter}
					setDateFilter={filters.setDateFilter}
					dateRanges={DATE_RANGES}
					disabled={isLoading}
				/>

				<div className="flex gap-2 sm:w-64 w-full mx-auto">
					<Button
						className="flex-grow text-lg font-medium"
						onClick={handleCheckData}
						disabled={isLoading || !input.cookie || !input.csrf}
					>
						{isLoading ? (
							<div className="flex items-center gap-2">
								<Loader2 className="animate-spin mx-auto" />
								<span>Checking...</span>
							</div>
						) : (
							'Check'
						)}
					</Button>
					<Button
						className="flex items-center gap-1"
						variant="destructive"
						size="icon"
						onClick={handleClearDatabase}
						disabled={isLoading}
					>
						<Trash className="h-4 w-4" />
					</Button>
				</div>

				{stats && (
					<>
						<CheckerStats stats={stats} isLoading={isLoading} />
						<DataTable
							data={stats.tokens}
							columns={TOKENS_COLUMNS}
							isLoading={isLoading}
						/>
						<DataTable
							data={stats.orders}
							columns={ORDERS_COLUMNS}
							isLoading={isLoading}
						/>
					</>
				)}
			</div>
		</main>
	);
}
