export enum MergeMode {
	/**
	 * Clean the output directory first
	 */
	CLEAN_FIRST = "clean_first",

	/**
	 * Replace conflicting files, except user files
	 */
	REPLACE = "replace",

	/**
	 * Replace all conflicting files, including user files
	 */
	REPLACE_ALL = "replace_all",
}

export interface ProgramDefinition {
	/**
	 * @example "Visual Studio Code"
	 */
	folderName: string;

	/**
	 * @example "^22.0.14"
	 */
	semver: string;

	/**
	 * @example [".config/"]
	 * @default []
	 */
	userFiles?: string[];

	/**
	 * @default MergeMode.REPLACE
	 */
	mergeMode?: MergeMode;
}
