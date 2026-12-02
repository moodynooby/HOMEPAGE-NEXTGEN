import { FolderGit2, History, Image, Radar } from "lucide-react";

/** Anchor ids for the home-page sections the command palette can jump to. */
export const SECTION_IDS = {
	projects: "featured-items",
	radar: "technology-holdings",
	timeline: "recent-additions",
	gallery: "digitized-media",
};

export const JUMP_SECTIONS = [
	{
		id: SECTION_IDS.projects,
		name: "Jump to: Featured items",
		keywords: "jump navigate section featured projects",
		Icon: FolderGit2,
	},
	{
		id: SECTION_IDS.radar,
		name: "Jump to: Technology holdings",
		keywords: "jump navigate section radar technology",
		Icon: Radar,
	},
	{
		id: SECTION_IDS.timeline,
		name: "Jump to: Recent additions",
		keywords: "jump navigate section timeline releases",
		Icon: History,
	},
	{
		id: SECTION_IDS.gallery,
		name: "Jump to: Digitized media",
		keywords: "jump navigate section gallery media",
		Icon: Image,
	},
];
