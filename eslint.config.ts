import eslint from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";
import prettier from "eslint-plugin-prettier/recommended";

export default defineConfig(
	globalIgnores([
		"dist/",
		"types/",
		"node_modules/"
	]),
	{
		extends: [
			eslint.configs.recommended,
			tseslint.configs.strictTypeChecked,
			tseslint.configs.stylisticTypeChecked,
			prettier,
		],
		languageOptions: {
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname,
			},
		},
		files: [
			// "./*.config.ts",
			// "./*.config.js",
			"./lib/**/*.ts",
			"./bin/**/*.ts",
		],
		rules: {
			"@typescript-eslint/ban-ts-comment": "off",
		},
	},
);
