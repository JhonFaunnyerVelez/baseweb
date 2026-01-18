// @ts-check

import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
	site: 'https://yalaku-lodge.com',
	integrations: [tailwind()],
	build: {
		inlineStylesheets: 'auto',
	},
	compressHTML: true,
	prefetch: {
		prefetchAll: true,
		defaultStrategy: 'hover',
	},
	vite: {
		build: {
			cssCodeSplit: false,
		},
	},
});
