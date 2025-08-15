import axios from 'axios';
import { NextResponse } from 'next/server';

import { IMAGES } from '@/constants/captcha';

export async function GET() {
	try {
		const randomImage = IMAGES[Math.floor(Math.random() * IMAGES.length)];

		const imageResponse = await axios.get(randomImage, {
			responseType: 'arraybuffer',
		});
		const imageBuffer = Buffer.from(imageResponse.data, 'binary');

		return new NextResponse(imageBuffer, {
			headers: {
				'Content-Type': imageResponse.headers['content-type'],
			},
		});
	} catch (error) {
		console.error('Error fetching random image:', error);
		return NextResponse.json(
			{ error: 'Internal server error' },
			{ status: 500 },
		);
	}
}
