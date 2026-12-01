import PropTypes from "prop-types";
import ProjectCard from "@/components/ProjectCard";
import { FILTER_BOOKMARKED } from "@/config/ledger";

export default function ProjectsLedger({
	filteredProjects,
	sortedFilteredProjects,
	groupedProjects,
	years,
	isGroupedByYear,
	isMobile,
	shouldReduceMotion,
	entryNumbers,
	activeCategory,
}) {
	return (
		<>
			{filteredProjects.length === 0 ? (
				<div className="ia-empty">
					<p>
						{activeCategory === FILTER_BOOKMARKED
							? "No bookmarked projects yet. Click the bookmark icon on any project to save it here."
							: "Nothing filed under this heading yet."}
					</p>
					<p className="ia-empty__joke">
						The box is labelled. The box is empty. This is how archives begin.
					</p>
				</div>
			) : (
				<div key={activeCategory} className="relative">
					{isGroupedByYear ? (
						years.map((year) => (
							<section key={year} aria-labelledby={`year-${year}`}>
								<h2 className="ledger-year" id={`year-${year}`}>
									{year}
								</h2>
								<div className="w-full">
									{groupedProjects[year].map((project) => (
										<ProjectCard
											key={project.githubName}
											project={project}
											entryNumber={entryNumbers.get(project.githubName)}
											isMobile={isMobile}
											shouldReduceMotion={shouldReduceMotion}
											year={year}
										/>
									))}
								</div>
							</section>
						))
					) : (
						<div className="w-full">
							{sortedFilteredProjects.map((project) => (
								<ProjectCard
									key={project.githubName}
									project={project}
									entryNumber={entryNumbers.get(project.githubName)}
									isMobile={isMobile}
									shouldReduceMotion={shouldReduceMotion}
									year={project.year || "Unknown"}
								/>
							))}
						</div>
					)}
				</div>
			)}
		</>
	);
}

ProjectsLedger.propTypes = {
	filteredProjects: PropTypes.array.isRequired,
	sortedFilteredProjects: PropTypes.array.isRequired,
	groupedProjects: PropTypes.object.isRequired,
	years: PropTypes.arrayOf(PropTypes.string).isRequired,
	isGroupedByYear: PropTypes.bool.isRequired,
	isMobile: PropTypes.bool,
	shouldReduceMotion: PropTypes.bool,
	entryNumbers: PropTypes.instanceOf(Map).isRequired,
	activeCategory: PropTypes.string.isRequired,
};
