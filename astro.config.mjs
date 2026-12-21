import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://tsuaedn.github.io",
	base: "/passaware",
	prefetch: {
		defaultStrategy: "viewport",
	},
	output: "static",
	scopedStyleStrategy: "class",
	compressHTML: true,

	build: {
		assets: "_assets",
		inlineStylesheets: "auto",
	},

	vite: {
		build: {
			sourcemap: false,
			assetsInlineLimit: 4096,
			rolldownOptions: {
				output: {
					entryFileNames: "js/[hash].js",
					chunkFileNames: "js/chunks/[hash].js",
					assetFileNames: "_static/[hash][extname]",
				},
			},
		},
	},
});
