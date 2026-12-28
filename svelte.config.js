import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/kit/vite';

// Set BASE_PATH='' to build for a root-domain deployment (e.g. GoDaddy);
// defaults to the GitHub Pages subpath.
const base = process.env.BASE_PATH ?? '/slick-portfolio-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://kit.svelte.dev/docs/integrations#preprocessors
	// for more information about preprocessors
	preprocess: vitePreprocess(),
	vitePlugin: {
		inspector: {
			showToggleButton: 'always'
		}
	},
	kit: {
		adapter: adapter({ fallback: '404.html' }),
		alias: {
			$lib: './src/lib',
			'@data': './src/lib/data',
			'@components': './src/lib/components',
			'@md': './src/lib/md',
			'@stores': './src/lib/stores',
			'@utils': './src/lib/utils'
		},
		paths: {
			base: process.env.NODE_ENV === 'production' ? base : '',
			// Apache redirects /experience to /experience/, which breaks relative asset URLs,
			// so root-domain builds use root-absolute paths instead.
			relative: base !== ''
		},
		prerender: {
			handleHttpError: 'ignore',
			entries: ['/', '/experience', '/skills', '/education', '/search'],
			handleMissingId: 'ignore',
			crawl: true
		}
	}
};

export default config;
