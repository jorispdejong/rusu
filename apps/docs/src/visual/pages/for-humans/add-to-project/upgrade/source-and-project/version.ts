export type Version = 1 | 2 | 3;

export type VersionChange = { before: Version; after: Version; changeAt: number; delay?: number };

export const versionName = (version: Version): string => `version ${version}`;
