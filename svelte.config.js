import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),

	kit: {
		// Fully static build into `build/`, served by Cloudflare Workers static assets (wrangler.jsonc).
		adapter: adapter()
	}
};

export default config;
