import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";
import path from "node:path";

const __dirname = fileURLToPath(new URL(import.meta.url));
const here = (uri = "") => path.resolve(__dirname, uri);

export default defineConfig({
	clearScreen: false,
	build: {
		lib: {
			entry: here("bin/index.ts"),
			formats: ["es"],
			name: "gsm",
		},
	},
	plugins: [],
});
