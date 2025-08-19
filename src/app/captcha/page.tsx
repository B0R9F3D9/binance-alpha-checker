'use client';

import { ArrowRight, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useCaptchaData } from '@/hooks/useCaptchaData';

export default function Captcha() {
	const {
		isLoading,
		tookTime,
		captchaImage,
		fetchImage,
		position,
		isDragging,
		containerRef,
		sliderRef,
		handleMouseDown,
		handleTouchStart,
	} = useCaptchaData();

	return (
		<main className="p-6 flex justify-center">
			<div className="w-full max-w-4xl rounded-xl shadow-xl p-6 flex flex-col gap-4 dark:border dark:border-secondary">
				<h1 className="text-2xl mx-auto font-medium">Captcha Practice</h1>

				{isLoading ? (
					<div className="flex items-center justify-center h-48 w-full">
						<Loader2 className="animate-spin text-2xl" />
					</div>
				) : (
					<div
						ref={containerRef}
						className="block mx-auto mb-4 relative h-48 w-[310px] overflow-hidden touch-none"
						style={{
							backgroundPositionX: '-60px',
							backgroundImage: `url(${captchaImage})`,
						}}
					>
						<div
							ref={sliderRef}
							className="box-border mx-auto mb-4 absolute h-48 w-[60px] touch-none select-none"
							onMouseDown={handleMouseDown}
							onTouchStart={handleTouchStart}
							style={{
								cursor: isDragging ? 'grabbing' : 'grab',
								left: position + 'px',
								backgroundImage: `url(${captchaImage})`,
								animation:
									'0.3s ease-out 0s 1 normal both running SlideShowAnimation',
							}}
						/>
					</div>
				)}

				<div
					ref={containerRef}
					className="box-border mx-auto mb-4 flex relative border-1 border-solid
					bg-background h-[44px] w-[310px] items-center select-none touch-none"
				>
					<div
						className="absolute h-[44px] w-[44px] flex select-none touch-none"
						onMouseDown={handleMouseDown}
						onTouchStart={handleTouchStart}
						style={{
							left: position + 'px',
							cursor: isDragging ? 'grabbing' : 'grab',
							background: 'linear-gradient(#f8d12f 0, #f0b90b 100%)',
						}}
					>
						<ArrowRight className="m-auto" />
					</div>
				</div>

				<Button
					className="mx-auto"
					variant="outline"
					onClick={fetchImage}
					disabled={isDragging || isLoading}
				>
					New Captcha
				</Button>

				{tookTime !== 0 && (
					<div className="text-center">
						<p className="text-base">Took time: {tookTime.toFixed(2)}ms</p>
					</div>
				)}
			</div>
		</main>
	);
}
