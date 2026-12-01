import { FolderGit2 } from "lucide-react";
import PropTypes from "prop-types";
import { useState } from "react";
import { Link } from "react-router-dom";
import { SECTION_IDS } from "@/config/sections";
import projectsData from "@/content/projects.json";
import { formatNumber } from "@/utils/format";
import { selectFeaturedProjects } from "@/utils/projects";

const featuredProjects = selectFeaturedProjects(projectsData);

function FeaturedThumb({ src }) {
	const [failed, setFailed] = useState(!src);

	if (failed) {
		return (
			<span className="featured-thumb__fallback" aria-hidden="true">
				<FolderGit2 size={36} strokeWidth={1.25} />
			</span>
		);
	}

	return (
		<img src={src} alt="" loading="lazy" onError={() => setFailed(true)} />
	);
}

FeaturedThumb.propTypes = {
	src: PropTypes.string,
};

export default function FeaturedWork({
	featuredMeta,
	activeRadarProjects,
	embedded = false,
}) {
	const cards = featuredProjects.map((project) => {
		const meta = featuredMeta[project.githubName] || {};
		const isHighlighted = activeRadarProjects.includes(project.githubName);
		return (
			<Link
				key={project.githubName}
				to={`/projects/${project.githubName}`}
				className="featured-card"
				style={{
					outline: isHighlighted
						? "2px solid var(--color-chart-adopt)"
						: "none",
					outlineOffset: "4px",
				}}
			>
				<div className="featured-thumb">
					<FeaturedThumb src={project.githubImg} />
				</div>
				<h3 className="editorial-card-title">{project.githubName}</h3>
				<p
					className="editorial-body"
					style={{
						fontSize: "0.875rem",
						lineHeight: 1.5,
						display: "-webkit-box",
						WebkitLineClamp: 2,
						WebkitBoxOrient: "vertical",
						overflow: "hidden",
						marginBottom: 0,
					}}
				>
					{project.tagline}
				</p>
				<div
					style={{
						display: "flex",
						flexWrap: "wrap",
						alignItems: "center",
						gap: "0.75rem",
						marginTop: "auto",
						paddingTop: "0.5rem",
						fontFamily: "var(--font-family-code)",
						fontSize: "0.7rem",
						letterSpacing: "0.1em",
						textTransform: "uppercase",
					}}
				>
					<span className="text-accent">{project.category}</span>
					{meta.stars > 0 && (
						<span className="text-secondary">
							{formatNumber(meta.stars)} stars
						</span>
					)}
					{meta.addon?.averageDailyUsers > 0 && (
						<span className="text-secondary">
							{formatNumber(meta.addon.averageDailyUsers)} users
						</span>
					)}
				</div>
			</Link>
		);
	});

	if (embedded) {
		return <div className="featured-grid">{cards}</div>;
	}

	return (
		<section
			className="editorial-container"
			id={SECTION_IDS.projects}
			style={{ marginTop: "4rem" }}
		>
			<div
				style={{
					display: "flex",
					alignItems: "baseline",
					justifyContent: "space-between",
					flexWrap: "wrap",
					gap: "0.5rem",
					borderBottom: "2px solid var(--color-text-primary)",
					paddingBottom: "6px",
					marginBottom: "14px",
				}}
			>
				<h2 className="editorial-subheading" style={{ fontSize: "1.25rem" }}>
					Featured Items
				</h2>
				<p className="editorial-meta">
					{featuredProjects.length} of {projectsData.length} items · metadata
					incomplete
				</p>
			</div>
			<div className="featured-grid">{cards}</div>
		</section>
	);
}

FeaturedWork.propTypes = {
	featuredMeta: PropTypes.object.isRequired,
	activeRadarProjects: PropTypes.arrayOf(PropTypes.string).isRequired,
	embedded: PropTypes.bool,
};
