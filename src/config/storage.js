export const STORAGE_KEYS = {
	bookmarks: "bookmarked_projects",
};

const DAY = 24 * 60 * 60 * 1000;

// Bump a prefix's version whenever the shape of the cached value changes.
const CACHE_DEFS = {
	repoMetadata: ["github_meta_v3_", 7 * DAY],
	repoReleases: ["github_releases_v1_", DAY],
	userStats: ["github_user_stats_v1_", DAY],
	addonMetadata: ["amo_meta_v1_", DAY],
	projectHealth: ["github_health_v1_", DAY],
	readme: ["readme_v1_", DAY],
};

export const CACHE_ENTRIES = Object.fromEntries(
	Object.entries(CACHE_DEFS).map(([name, [prefix, ttl]]) => [
		name,
		(id) => ({ key: `${prefix}${id}`, ttl }),
	]),
);
