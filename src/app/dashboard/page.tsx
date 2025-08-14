'use client';

import { Loader2, Trash } from 'lucide-react';

import { Chart } from '@/components/Dashboard/Chart';
import { TOKENS_COLUMNS } from '@/components/Dashboard/TokensColumns';
import { TokenSelector } from '@/components/Dashboard/TokenSelector';
import { DataTable } from '@/components/DataTable';
import { DateFilter } from '@/components/DateFilter';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { DATE_RANGES } from '@/constants/dashboard';
import { useDashboardData } from '@/hooks/useDashboardData';

export default function Dashboard() {
	const {
		tokens,
		selectedTokens,
		toggleTokenSelection,
		dateFilter,
		setDateFilter,
		stats,
		handleClearDatabase,
		handleRecheck,
		isLoading,
	} = useDashboardData();

	return (
		<main className="p-6 flex justify-center">
			<div className="w-full max-w-4xl rounded-xl shadow-xl p-6 flex flex-col gap-4 dark:border dark:border-secondary">
				<h1 className="text-2xl mx-auto font-medium">Dashboard</h1>

				<TokenSelector
					tokens={tokens}
					selectedTokens={selectedTokens}
					toggleTokenSelection={toggleTokenSelection}
					disabled={isLoading}
				/>

				<DateFilter
					dateFilter={dateFilter}
					setDateFilter={setDateFilter}
					dateRanges={DATE_RANGES}
					disabled={isLoading}
				/>

				<div className="flex gap-2 sm:w-64 w-full mx-auto">
					<Button
						className="flex-grow text-lg font-medium"
						onClick={handleRecheck}
						disabled={isLoading || selectedTokens.length === 0}
					>
						{isLoading ? (
							<div className="flex items-center gap-2">
								<Loader2 className="animate-spin mx-auto" />
								<span>Checking...</span>
							</div>
						) : (
							'Recheck'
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

				{stats.length > 1 &&
					(isLoading ? <Skeleton className="h-80" /> : <Chart data={stats} />)}

				{stats.length > 0 && (
					<DataTable
						data={stats}
						columns={TOKENS_COLUMNS}
						isLoading={isLoading}
					/>
				)}
			</div>
		</main>
	);
}
