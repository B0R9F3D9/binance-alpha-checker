import { FlatCompat } from '@eslint/eslintrc';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
	baseDirectory: __dirname,
});

export default [
	{ ignores: ['node_modules', 'out', '.next', 'public'] },
	...compat.config({
		extends: [
			'next/core-web-vitals',
			'plugin:@typescript-eslint/recommended',
			'prettier',
		],
	}),
];
