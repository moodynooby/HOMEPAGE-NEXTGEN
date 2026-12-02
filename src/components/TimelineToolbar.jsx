import { ArrowUpDown, Filter, RotateCcw, Search, X } from "lucide-react";
import PropTypes from "prop-types";
import { FILTER_ALL } from "@/config/ledger";

export default function TimelineToolbar({
	sortDesc,
	setSortDesc,
	handleResetFilters,
	selectedProject,
	setSelectedProject,
	searchQuery,
	setSearchQuery,
	projectFilterOptions,
	totalProjects,
}) {
	const isFiltered = selectedProject !== FILTER_ALL || Boolean(searchQuery);

	return (
		<div className="timeline-toolbar">
			<div className="timeline-toolbar__head">
				<div>
					<h3 className="timeline-toolbar__title">
						Interactive project timeline &amp; release milestones
					</h3>
					<p className="timeline-toolbar__desc">
						Chronological evolution and release changelog across the{" "}
						{totalProjects} ecosystem applications.
					</p>
				</div>

				<div className="flex items-center gap-2">
					<button
						type="button"
						onClick={() => setSortDesc(!sortDesc)}
						className="btn btn-outlined btn-sm"
						aria-label={sortDesc ? "Sort oldest first" : "Sort newest first"}
					>
						<ArrowUpDown size={14} />
						<span>{sortDesc ? "Newest first" : "Oldest first"}</span>
					</button>

					{isFiltered && (
						<button
							type="button"
							onClick={handleResetFilters}
							className="btn btn-outlined btn-sm"
							aria-label="Reset filters"
						>
							<RotateCcw size={14} />
							<span>Reset filters</span>
						</button>
					)}
				</div>
			</div>

			<div className="search-field">
				<Search size={16} className="search-field__icon" aria-hidden="true" />
				<input
					type="text"
					placeholder="Search milestones, versions, features, or commits..."
					value={searchQuery}
					onChange={(e) => setSearchQuery(e.target.value)}
					data-testid="milestone-search"
					aria-label="Search milestones"
					className={`input search-field__input${searchQuery ? " search-field__input--clearable" : ""}`}
				/>
				{searchQuery && (
					<button
						type="button"
						onClick={() => setSearchQuery("")}
						aria-label="Clear search query"
						className="icon-btn search-field__clear"
					>
						<X size={16} />
					</button>
				)}
			</div>

			<div className="flex items-center gap-2 flex-wrap">
				<span className="ia-meta timeline-toolbar__filter-label">
					<Filter size={14} /> Repos:
				</span>

				{projectFilterOptions.map((opt) => {
					const isSelected = selectedProject === opt.id;
					const dotColor = opt.color || "var(--ia-ink)";
					return (
						<button
							type="button"
							key={opt.id}
							onClick={() => setSelectedProject(opt.id)}
							aria-label={`Filter by ${opt.label}`}
							data-testid={`filter-${opt.id}`}
							className={`chip chip-sm${isSelected ? " chip-primary" : ""}`}
						>
							{opt.id !== FILTER_ALL && (
								<span className="chip__dot" style={{ "--accent": dotColor }} />
							)}
							<span>
								{opt.label} ({opt.count})
							</span>
						</button>
					);
				})}
			</div>
		</div>
	);
}

TimelineToolbar.propTypes = {
	sortDesc: PropTypes.bool.isRequired,
	setSortDesc: PropTypes.func.isRequired,
	handleResetFilters: PropTypes.func.isRequired,
	selectedProject: PropTypes.string.isRequired,
	setSelectedProject: PropTypes.func.isRequired,
	searchQuery: PropTypes.string.isRequired,
	setSearchQuery: PropTypes.func.isRequired,
	projectFilterOptions: PropTypes.array.isRequired,
	totalProjects: PropTypes.number.isRequired,
};
