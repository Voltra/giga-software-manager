import type { ProgramDefinition } from "@/lib/ProgramDefinition";

export interface GsmConfig {
	/**
	 * @example "/some/dir/prgm/"
	 */
	rootFolder: string;

	programs: ProgramDefinition[];
}
