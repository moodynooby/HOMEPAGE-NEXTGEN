import { ArrowLeft, ArrowRight } from "lucide-react";
import PropTypes from "prop-types";
import { Link as RouterLink } from "react-router-dom";

export default function ProjectPager({ prevProject, nextProject }) {
	return (
		<nav className="project-pager" aria-label="Project navigation">
			{prevProject ? (
				<RouterLink
					to={`/projects/${prevProject.githubName}`}
					className="project-pager__cell"
				>
					<span className="project-pager__label">
						<ArrowLeft size={13} aria-hidden="true" />
						Previous entry
					</span>
					<span className="project-pager__title">{prevProject.githubName}</span>
				</RouterLink>
			) : (
				<span
					className="project-pager__cell project-pager__cell--empty"
					aria-hidden="true"
				>
					<span className="project-pager__label">Beginning of collection</span>
				</span>
			)}

			{nextProject ? (
				<RouterLink
					to={`/projects/${nextProject.githubName}`}
					className="project-pager__cell project-pager__cell--next"
				>
					<span className="project-pager__label">
						Next entry
						<ArrowRight size={13} aria-hidden="true" />
					</span>
					<span className="project-pager__title">{nextProject.githubName}</span>
				</RouterLink>
			) : (
				<span
					className="project-pager__cell project-pager__cell--next project-pager__cell--empty"
					aria-hidden="true"
				>
					<span className="project-pager__label">End of collection</span>
				</span>
			)}
		</nav>
	);
}

ProjectPager.propTypes = {
	prevProject: PropTypes.object,
	nextProject: PropTypes.object,
};
