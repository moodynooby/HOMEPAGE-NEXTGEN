import { FolderGit2 } from "lucide-react";
import PropTypes from "prop-types";
import { useState } from "react";
import { Link } from "react-router-dom";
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

export default function FeaturedWork({ featuredMeta, activeRadarProjects }) {
	return (
		<div className="featured-grid">
			{featuredProjects.map((project) => {
				const meta = featuredMeta[project.githubName] || {};
				const isHighlighted = activeRadarProjects.includes(project.githubName);

				return (
					<Link
						key={project.githubName}
						to={`/projects/${project.githubName}`}
						className={`featured-card${isHighlighted ? " featured-card--highlighted" : ""}`}
					>
						<div className="featured-thumb">
							<FeaturedThumb src={project.githubImg} />
						</div>
						<h3 className="ia-card-title">{project.githubName}</h3>
						<p>{project.tagline}</p>
						<div>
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
			})}
		</div>
	);
}

FeaturedWork.propTypes = {
	featuredMeta: PropTypes.object.isRequired,
	activeRadarProjects: PropTypes.arrayOf(PropTypes.string).isRequired,
};
