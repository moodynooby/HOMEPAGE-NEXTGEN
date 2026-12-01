import { Bookmark, Library, RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import PropTypes from "prop-types";
import { Link, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import ProjectsLedger from "@/components/ProjectsLedger";
import ProjectsSkeleton from "@/components/ProjectsSkeleton";
import ProjectsToolbar from "@/components/ProjectsToolbar";
import SiteFooter from "@/components/SiteFooter";
import { FILTER_ALL, FILTER_BOOKMARKED } from "@/config/ledger";
import { SITE_GITHUB_PROFILE } from "@/config/site";
import { useBookmarksContext } from "@/contexts/BookmarksContext";
import useIsMobile from "@/hooks/useIsMobile";
import usePageTitle from "@/hooks/usePageTitle";
import useProjectFilters from "@/hooks/useProjectFilters";
import useProjectsData from "@/hooks/useProjectsData";

export default function Projects({ showAppBar = true }) {
	usePageTitle("Projects");
	const isMobile = useIsMobile();
	const { projects, loading, loadError } = useProjectsData();
	const location = useLocation();
	const shouldReduceMotion = useReducedMotion();
	const { bookmarks, isBookmarked } = useBookmarksContext();
	const filters = useProjectFilters(projects, isBookmarked, location);

	if (loading) return <ProjectsSkeleton showAppBar={showAppBar} />;

	if (loadError) {
		return (
			<div className="editorial-container" style={{ padding: "3rem 20px" }}>
				<div className="alert alert-error">
					{loadError} The finding aid is temporarily unavailable. Please ask a
					librarian; there is no librarian.
				</div>
			</div>
		);
	}

	const savedOnly = filters.activeCategory === FILTER_BOOKMARKED;
	const categoryCount = Object.keys(filters.categoryCounts).length;

	const toggleSaved = () => {
		filters.setActiveCategory(savedOnly ? FILTER_ALL : FILTER_BOOKMARKED);
	};

	return (
		<div className="ia-page-shell">
			{showAppBar && <Header />}
			<main
				id="main-content"
				style={{
					paddingTop: showAppBar ? "22px" : 0,
					paddingBottom: "28px",
					minHeight: "70vh",
				}}
			>
				<div className="ia-collection">
					<motion.div
						initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						transition={
							shouldReduceMotion ? { duration: 0 } : { duration: 0.5 }
						}
					>
						<p className="ia-crumbs">
							<Link to="/">Archive</Link>
							<span className="sep">›</span>
							<span>Collections</span>
							<span className="sep">›</span>
							<span>Projects</span>
						</p>

						<header className="ia-collection-head">
							<span className="ia-collection-head__glyph" aria-hidden="true">
								<Library size={34} strokeWidth={1} />
							</span>

							<div className="ia-collection-head__body">
								<h1 className="ia-collection-head__title">Projects</h1>
								<p className="ia-collection-head__byline">
									by{" "}
									<a
										href={SITE_GITHUB_PROFILE}
										target="_blank"
										rel="noopener noreferrer"
									>
										Manas Doshi
									</a>
								</p>
							</div>

							<div className="ia-collection-head__actions">
								<button
									type="button"
									onClick={toggleSaved}
									aria-pressed={savedOnly}
									className="ia-collection-action"
								>
									<Bookmark
										size={17}
										strokeWidth={1.5}
										aria-hidden="true"
										fill={savedOnly ? "currentColor" : "none"}
									/>
									<span>Saved</span>
								</button>

								{filters.activeFiltersCount > 0 && (
									<button
										type="button"
										onClick={filters.handleResetFilters}
										className="ia-collection-action"
									>
										<RotateCcw size={17} strokeWidth={1.5} aria-hidden="true" />
										<span>Reset all filters</span>
									</button>
								)}
							</div>
						</header>

						<div className="ia-collection-layout">
							<div className="ia-collection-main">
								<dl className="ia-collection-meta">
									<dt>Identifier</dt>
									<dd>collection:projects</dd>
									<dt>Creator</dt>
									<dd>Manas Doshi</dd>
									<dt>Items</dt>
									<dd>{projects.length} catalogued</dd>
									<dt>Mediatype</dt>
									<dd>software</dd>
									<dt>Access</dt>
									<dd>open (send help)</dd>
								</dl>

								<p className="ia-collection-description">
									Every side project, catalogued with the same care usually
									reserved for things people actually finish. Some still
									compile. Most are preserved in their natural habitat: a
									repository nobody has opened since 2023.
								</p>

								<p className="ia-note">
									Reading room rules apply: do not reshelve anything, do not
									fold the corners of the README, and do not ask when the
									rewrite is coming. It is coming.
								</p>

								<ProjectsToolbar
									activeCategory={filters.activeCategory}
									setActiveCategory={filters.setActiveCategory}
									searchQuery={filters.searchQuery}
									setSearchQuery={filters.setSearchQuery}
									sortBy={filters.sortBy}
									setSortBy={filters.setSortBy}
									selectedLanguages={filters.selectedLanguages}
									toggleLanguage={filters.toggleLanguage}
									categories={filters.categories}
									categoryCounts={filters.categoryCounts}
									bookmarks={bookmarks}
									totalProjects={projects.length}
									filteredCount={filters.filteredProjects.length}
									allLanguages={filters.allLanguages}
								/>

								<ProjectsLedger
									filteredProjects={filters.filteredProjects}
									sortedFilteredProjects={filters.sortedFilteredProjects}
									groupedProjects={filters.groupedProjects}
									years={filters.years}
									isGroupedByYear={filters.isGroupedByYear}
									isMobile={isMobile}
									shouldReduceMotion={shouldReduceMotion}
									entryNumbers={filters.entryNumbers}
									activeCategory={filters.activeCategory}
								/>
							</div>

							<aside
								className="ia-collection-side"
								aria-label="Collection details"
							>
								<section className="ia-side-box">
									<h2 className="ia-side-box__title">Collection statistics</h2>
									<p className="ia-side-box__stat">
										<span>{categoryCount}</span> Categories
									</p>
									<p className="ia-side-box__stat">
										<span>{filters.allLanguages.length}</span> Technologies
									</p>
									<p className="ia-side-box__stat">
										<span>{bookmarks.length}</span> Saved
									</p>
								</section>

								<section className="ia-side-box">
									<h2 className="ia-side-box__title">In Collections</h2>
									<ul className="ia-side-links">
										<li>
											<Link to="/gallery">Gallery</Link>
											<span aria-hidden="true">›</span>
										</li>
										<li>
											<Link to="/links">Directory</Link>
											<span aria-hidden="true">›</span>
										</li>
										<li>
											<Link to="/radar">Tech Radar</Link>
											<span aria-hidden="true">›</span>
										</li>
									</ul>
								</section>

								<section className="ia-side-box">
									<h2 className="ia-side-box__title">Catalogued by</h2>
									<p className="ia-side-box__note">
										Manas Doshi. Open access, no login, no account to delete.
									</p>
								</section>
							</aside>
						</div>
					</motion.div>
				</div>
			</main>
			<SiteFooter />
		</div>
	);
}

Projects.propTypes = {
	showAppBar: PropTypes.bool,
};
