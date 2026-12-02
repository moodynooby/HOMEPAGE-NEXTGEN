import { RotateCcw } from "lucide-react";
import PropTypes from "prop-types";
import MilestoneCard from "@/components/MilestoneCard";
import MilestoneChangelogDrawer from "@/components/MilestoneChangelogDrawer";
import TimelineToolbar from "@/components/TimelineToolbar";
import { FILTER_ALL } from "@/config/ledger";
import useTimelineFilters from "@/hooks/useTimelineFilters";

export default function ProjectTimeline({ limit = null, compact = false }) {
	const {
		projectConfig,
		totalMilestones,
		selectedProject,
		setSelectedProject,
		searchQuery,
		setSearchQuery,
		sortDesc,
		setSortDesc,
		activeMilestone,
		visibleCount,
		setVisibleCount,
		projectFilterOptions,
		filteredMilestones,
		resetFilters,
		setActiveMilestone,
	} = useTimelineFilters(limit);

	const isEmpty = filteredMilestones.length === 0;

	return (
		<div
			className={`timeline${compact ? " timeline--compact" : ""}`}
			data-testid="project-timeline"
		>
			{!compact && (
				<>
					<TimelineToolbar
						sortDesc={sortDesc}
						setSortDesc={setSortDesc}
						handleResetFilters={resetFilters}
						selectedProject={selectedProject}
						setSelectedProject={setSelectedProject}
						searchQuery={searchQuery}
						setSearchQuery={setSearchQuery}
						projectFilterOptions={projectFilterOptions}
						totalProjects={Object.keys(projectConfig).length}
					/>

					<hr className="ia-divider" />

					<div className="timeline__status">
						<span className="ia-meta">
							Showing {Math.min(visibleCount, filteredMilestones.length)} of{" "}
							{totalMilestones} milestones
							{selectedProject !== FILTER_ALL && ` in ${selectedProject}`}
							{searchQuery && ` matching "${searchQuery}"`}
						</span>
						<span className="ia-meta">
							Click any card to open changelog details
						</span>
					</div>
				</>
			)}

			{isEmpty ? (
				<div className="timeline__empty">
					{searchQuery || selectedProject !== FILTER_ALL ? (
						<>
							<p className="timeline__empty-text">
								No milestones found matching your filters.
							</p>
							<button
								type="button"
								onClick={resetFilters}
								className="btn btn-outlined btn-sm"
							>
								<RotateCcw size={14} />
								<span>Clear filters</span>
							</button>
						</>
					) : (
						<p className="ia-meta timeline__empty-text">
							Accession records are temporarily unavailable (GitHub API rate
							limit).
						</p>
					)}
				</div>
			) : (
				<div className="timeline__body">
					<span className="timeline__spine" aria-hidden="true" />

					<div className="timeline__list">
						{filteredMilestones.slice(0, visibleCount).map((milestone) => (
							<MilestoneCard
								key={milestone.id}
								milestone={milestone}
								proj={projectConfig[milestone.project] || {}}
								onOpen={setActiveMilestone}
							/>
						))}
					</div>

					{limit && filteredMilestones.length > visibleCount && (
						<div className="timeline__more">
							<button
								type="button"
								onClick={() => setVisibleCount((prev) => prev + limit)}
								className="btn btn-outlined btn-sm"
							>
								Load more milestones ({filteredMilestones.length - visibleCount}{" "}
								remaining)
							</button>
						</div>
					)}
				</div>
			)}

			<MilestoneChangelogDrawer
				activeMilestone={activeMilestone}
				onClose={() => setActiveMilestone(null)}
				projectConfig={projectConfig}
			/>
		</div>
	);
}

ProjectTimeline.propTypes = {
	limit: PropTypes.number,
	compact: PropTypes.bool,
};
