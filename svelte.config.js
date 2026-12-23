import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// GitHub Pages toont 404.html bij onbekende adressen.
		adapter: adapter({ fallback: '404.html' }),
		paths: {
			// GitHub Pages serveert de site onder /<repository>; de workflow vult dit in.
			base: process.env.BASE_PATH ?? ''
		}
	}
};

export default config;
