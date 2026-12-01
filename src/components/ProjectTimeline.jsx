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

	return (
		<div
			className={compact ? "project-timeline--compact" : "card"}
			data-testid="project-timeline"
			style={
				compact
					? { position: "relative" }
					: {
							padding: "1.5rem",
							border: "1px solid var(--color-border)",
							background:
								"color-mix(in srgb, var(--color-background-surface) 60%, transparent)",
							position: "relative",
						}
			}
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

					<hr className="editorial-divider" />

					<div
						style={{
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
							flexWrap: "wrap",
							gap: "8px",
							marginBottom: "1rem",
						}}
					>
						<span className="editorial-meta">
							Showing {Math.min(visibleCount, filteredMilestones.length)} of{" "}
							{totalMilestones} milestones
							{selectedProject !== FILTER_ALL && ` in ${selectedProject}`}
							{searchQuery && ` matching "${searchQuery}"`}
						</span>
						<span className="editorial-meta">
							Click any card to open changelog details
						</span>
					</div>
				</>
			)}

			{filteredMilestones.length === 0 ? (
				<div
					style={{
						padding: "2rem 1rem",
						textAlign: "center",
						border: "1px solid var(--color-border)",
						background: "var(--color-background-surface)",
					}}
				>
					{searchQuery || selectedProject !== FILTER_ALL ? (
						<>
							<p
								className="editorial-body"
								style={{
									color: "var(--color-text-secondary)",
									marginBottom: "0.75rem",
								}}
							>
								No milestones found matching your filters.
							</p>
							<button
								type="button"
								onClick={resetFilters}
								className="btn btn-outlined btn-sm"
							>
								<RotateCcw size={14} />
								<span>Clear Filters</span>
							</button>
						</>
					) : (
						<p
							className="editorial-meta"
							style={{ margin: 0, color: "var(--color-text-secondary)" }}
						>
							Accession records are temporarily unavailable (GitHub API rate
							limit).
						</p>
					)}
				</div>
			) : (
				<div
					style={{
						position: "relative",
						paddingLeft: "1.75rem",
					}}
				>
					<div
						style={{
							position: "absolute",
							left: "8px",
							top: 16,
							bottom: 16,
							width: 2,
							background: "var(--color-border)",
						}}
					/>

					<div
						style={{
							display: "flex",
							flexDirection: "column",
							gap: "14px",
						}}
					>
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
						<div
							style={{
								display: "flex",
								justifyContent: "center",
								marginTop: "2rem",
							}}
						>
							<button
								type="button"
								onClick={() => setVisibleCount((prev) => prev + limit)}
								className="btn btn-outlined btn-sm"
								style={{
									fontFamily: "var(--font-family-code)",
									letterSpacing: "0.08em",
									textTransform: "uppercase",
								}}
							>
								Load More Milestones ({filteredMilestones.length - visibleCount}{" "}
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
