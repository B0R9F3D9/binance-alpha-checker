import { useCallback, useEffect, useRef, useState } from 'react';

export const useCaptchaData = () => {
	const [isLoading, setIsLoading] = useState(false);
	const [startTime, setStartTime] = useState(0);
	const [tookTime, setTookTime] = useState(0);
	const [captchaImage, setCaptchaImage] = useState('');
	const [position, setPosition] = useState(0);
	const [isDragging, setIsDragging] = useState(false);
	const [startX, setStartX] = useState(0);
	const [startPosition, setStartPosition] = useState(0);
	const containerRef = useRef<HTMLDivElement>(null);
	const sliderRef = useRef<HTMLDivElement>(null);

	const fetchImage = useCallback(async () => {
		setTookTime(0);
		setPosition(0);
		setIsDragging(false);
		setIsLoading(true);

		try {
			const response = await fetch('/api/captcha/image');
			if (!response.ok) throw new Error('Failed to fetch image');

			const blob = await response.blob();
			const blobUrl = URL.createObjectURL(blob);
			setCaptchaImage(blobUrl);

			return () => URL.revokeObjectURL(blobUrl);
		} catch (error) {
			console.error('Error:', error);
		} finally {
			setIsLoading(false);
		}
	}, []);

	useEffect(() => {
		fetchImage();
	}, [fetchImage]);

	const startDrag = useCallback(
		(clientX: number) => {
			setIsDragging(true);
			setStartTime(performance.now());
			setStartX(clientX);
			setStartPosition(position);
			document.body.style.userSelect = 'none';
			document.body.style.cursor = 'grabbing';
		},
		[position],
	);

	const handleDrag = useCallback(
		(clientX: number) => {
			if (!isDragging) return;
			const newPosition = startPosition + (clientX - startX);
			setPosition(Math.max(0, Math.min(newPosition, 250)));
		},
		[isDragging, startX, startPosition],
	);

	const endDrag = useCallback(() => {
		setIsDragging(false);
		setTookTime(performance.now() - startTime);
		document.body.style.userSelect = '';
		document.body.style.cursor = '';
	}, [startTime]);

	const handleMouseDown = useCallback(
		(e: React.MouseEvent) => {
			e.preventDefault();
			startDrag(e.clientX);
		},
		[startDrag],
	);

	const handleMouseMove = useCallback(
		(e: MouseEvent) => {
			handleDrag(e.clientX);
		},
		[handleDrag],
	);

	const handleTouchStart = useCallback(
		(e: React.TouchEvent) => {
			startDrag(e.touches[0].clientX);
		},
		[startDrag],
	);

	const handleTouchMove = useCallback(
		(e: TouchEvent) => {
			handleDrag(e.touches[0].clientX);
		},
		[handleDrag],
	);

	useEffect(() => {
		window.addEventListener('mousemove', handleMouseMove);
		window.addEventListener('mouseup', endDrag);
		window.addEventListener('touchmove', handleTouchMove as EventListener);
		window.addEventListener('touchend', endDrag);

		return () => {
			window.removeEventListener('mousemove', handleMouseMove);
			window.removeEventListener('mouseup', endDrag);
			window.removeEventListener('touchmove', handleTouchMove as EventListener);
			window.removeEventListener('touchend', endDrag);
		};
	}, [handleMouseMove, handleTouchMove, endDrag]);

	return {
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
	};
};
