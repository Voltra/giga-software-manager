#!/usr/bin/env node

import { argv } from "node:process";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";

const args = await yargs(hideBin(argv))
	.usage("Usage: $0 <command> [options]")
	.version(import.meta.env.npm_package_version)
	.help("help")
	.alias("h", "help")
	.option("verbose", {
		alias: ["v"],
		type: "boolean",
		default: false,
	})
	.strictCommands()
	.strictOptions()
	.parseAsync();

console.log(args);
