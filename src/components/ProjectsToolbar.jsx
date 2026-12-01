import { Search } from "lucide-react";
import PropTypes from "prop-types";
import { FILTER_ALL, FILTER_BOOKMARKED, SORT_OPTIONS } from "@/config/ledger";

export default function ProjectsToolbar({
	activeCategory,
	setActiveCategory,
	searchQuery,
	setSearchQuery,
	sortBy,
	setSortBy,
	selectedLanguages,
	toggleLanguage,
	categories,
	categoryCounts,
	bookmarks,
	totalProjects,
	filteredCount,
	allLanguages,
}) {
	return (
		<>
			<div className="ia-ledger-head">
				<h2 className="ia-ledger-title">The Project Ledger</h2>
				<p className="ia-ledger-count">
					{filteredCount} of {totalProjects} items
				</p>
			</div>
			<p className="ia-ledger-note">
				A running index of shipped work · some records incomplete
			</p>

			<div className="projects-toolbar">
				<label className="projects-toolbar__search">
					<Search size={15} aria-hidden="true" />
					<input
						type="search"
						value={searchQuery}
						onChange={(event) => setSearchQuery(event.target.value)}
						placeholder="Filter by name, tagline, or technology"
						aria-label="Search projects"
						className="projects-toolbar__input"
					/>
				</label>

				<div className="projects-toolbar__sort">
					<label htmlFor="sort-select" className="projects-toolbar__label">
						Sort by
					</label>
					<select
						id="sort-select"
						aria-label="Sort by"
						value={sortBy}
						onChange={(event) => setSortBy(event.target.value)}
						className="select projects-toolbar__select"
					>
						{SORT_OPTIONS.map((option) => (
							<option key={option} value={option}>
								{option}
							</option>
						))}
					</select>
				</div>
			</div>

			<div className="projects-toolbar__group">
				<p className="projects-toolbar__label">Categories</p>
				<div className="projects-toolbar__chips">
					{categories.map((category) => {
						let count = 0;
						if (category === FILTER_ALL) {
							count = totalProjects;
						} else if (category === FILTER_BOOKMARKED) {
							count = bookmarks.length;
						} else {
							count = categoryCounts[category] || 0;
						}
						const label =
							category === FILTER_BOOKMARKED
								? `Saved (${count})`
								: `${category} · ${count}`;
						const isActive = activeCategory === category;
						return (
							<button
								type="button"
								key={category}
								onClick={() => setActiveCategory(category)}
								className={`chip ${isActive ? "chip-primary" : ""}`}
								aria-pressed={isActive}
							>
								{label}
							</button>
						);
					})}
				</div>
			</div>

			{allLanguages.length > 0 && (
				<div className="projects-toolbar__group projects-toolbar__group--last">
					<p className="projects-toolbar__label">Technologies / Languages</p>
					<div className="projects-toolbar__chips">
						{allLanguages.map((language) => {
							const isSelected = selectedLanguages.includes(language);
							return (
								<button
									type="button"
									key={language}
									onClick={() => toggleLanguage(language)}
									className={`chip chip-sm ${isSelected ? "chip-primary" : ""}`}
									aria-pressed={isSelected}
								>
									{language}
								</button>
							);
						})}
					</div>
				</div>
			)}
		</>
	);
}

ProjectsToolbar.propTypes = {
	activeCategory: PropTypes.string.isRequired,
	setActiveCategory: PropTypes.func.isRequired,
	searchQuery: PropTypes.string.isRequired,
	setSearchQuery: PropTypes.func.isRequired,
	sortBy: PropTypes.string.isRequired,
	setSortBy: PropTypes.func.isRequired,
	selectedLanguages: PropTypes.arrayOf(PropTypes.string).isRequired,
	toggleLanguage: PropTypes.func.isRequired,
	categories: PropTypes.arrayOf(PropTypes.string).isRequired,
	categoryCounts: PropTypes.object.isRequired,
	bookmarks: PropTypes.array.isRequired,
	totalProjects: PropTypes.number.isRequired,
	filteredCount: PropTypes.number.isRequired,
	allLanguages: PropTypes.arrayOf(PropTypes.string).isRequired,
};
