import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({
	baseDirectory: import.meta.dirname,
});

// eslint-disable-next-line import/no-anonymous-default-export
export default [
	{
		ignores: ['node_modules', 'out', '.next', 'public'],
	},
	...compat.config({
		extends: ['next/core-web-vitals', 'next/typescript', 'prettier'],
		rules: {
			'@typescript-eslint/no-unused-vars': 'warn',
		},
	}),
];
