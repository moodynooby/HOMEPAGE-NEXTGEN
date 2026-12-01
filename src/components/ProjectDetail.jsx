import { Bookmark, Code2, ExternalLink, Share2 as Share } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import ReactMarkdown from "react-markdown";
import { Link as RouterLink, useParams } from "react-router-dom";
import remarkGfm from "remark-gfm";
import Header from "@/components/Header";
import ProjectPager from "@/components/ProjectPager";
import ReadmeSkeleton from "@/components/ReadmeSkeleton";
import SiteFooter from "@/components/SiteFooter";
import UsageTrends from "@/components/UsageTrends";
import { amoAddonUrl, githubRepoUrl, SITE_GITHUB_PROFILE } from "@/config/site";
import projects from "@/content/projects.json";
import { useBookmarksContext } from "@/contexts/BookmarksContext";
import useProjectDetail from "@/hooks/useProjectDetail";

export default function ProjectDetail() {
	const { projectName } = useParams();
	const shouldReduceMotion = useReducedMotion();
	const { isBookmarked, toggleBookmark } = useBookmarksContext();
	const bookmarked = isBookmarked(projectName);
	const label = bookmarked ? "Remove bookmark" : "Bookmark project";

	const projectIndex = projects.findIndex(
		(p) => p.githubName.toLowerCase() === projectName?.toLowerCase(),
	);
	const project = projectIndex === -1 ? null : projects[projectIndex];
	const {
		markdown,
		loading,
		repoStats,
		addonStats,
		snackbarOpen,
		handleShare,
	} = useProjectDetail(project);

	if (!project) return null;

	const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
	const nextProject =
		projectIndex > -1 && projectIndex < projects.length - 1
			? projects[projectIndex + 1]
			: null;

	return (
		<div className="ia-page-shell">
			<Header />

			<motion.div
				initial={shouldReduceMotion ? false : { opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4 }}
			>
				<main id="main-content" className="ia-collection">
					<p className="ia-crumbs">
						<RouterLink to="/">Archive</RouterLink>
						<span className="sep">›</span>
						<RouterLink to="/projects">Collections</RouterLink>
						<span className="sep">›</span>
						<span>{project.category}</span>
					</p>

					<header className="ia-collection-head">
						<span className="ia-collection-head__glyph" aria-hidden="true">
							<Code2 size={34} strokeWidth={1.25} />
						</span>

						<div className="ia-collection-head__body">
							<h1 className="ia-collection-head__title">
								{project.githubName}
							</h1>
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
								onClick={() => toggleBookmark(projectName)}
								aria-label={label}
								aria-pressed={bookmarked}
								className="ia-collection-action"
								title={label}
							>
								<Bookmark
									size={17}
									strokeWidth={1.5}
									aria-hidden="true"
									fill={bookmarked ? "currentColor" : "none"}
								/>
								<span>{bookmarked ? "Saved" : "Favorite"}</span>
							</button>
							<button
								type="button"
								onClick={handleShare}
								aria-label="Share Project"
								className="ia-collection-action"
								title="Share Project"
							>
								<Share size={17} strokeWidth={1.5} aria-hidden="true" />
								<span>Share</span>
							</button>
							<a
								href={githubRepoUrl(project.githubName)}
								target="_blank"
								rel="noopener noreferrer"
								className="ia-collection-action"
								title="Open GitHub repository"
							>
								<ExternalLink size={17} strokeWidth={1.5} aria-hidden="true" />
								<span>Source</span>
							</a>
						</div>
					</header>

					<div className="ia-item-layout">
						<article>
							<dl className="ia-collection-meta">
								<dt>Topics</dt>
								<dd>
									<RouterLink to="/projects">{project.category}</RouterLink>
								</dd>
								<dt>Collection</dt>
								<dd>
									<RouterLink to="/projects">projects</RouterLink>
								</dd>
								<dt>Creator</dt>
								<dd>Manas Doshi</dd>
								<dt>Date</dt>
								<dd>{repoStats?.year || "undated"}</dd>
								<dt>Language</dt>
								<dd>{repoStats?.language || project.language || "unknown"}</dd>
								<dt>Identifier</dt>
								<dd>{project.githubName.toLowerCase()}</dd>
								<dt>Mediatype</dt>
								<dd>software</dd>
							</dl>

							<p className="ia-collection-description">{project.tagline}</p>

							<div className="ia-fulltext-label">
								<h2>Full text</h2>
								<span>README · OCR by a very confident intern</span>
							</div>

							{loading ? (
								<ReadmeSkeleton />
							) : (
								<div className="readme-content">
									<ReactMarkdown
										remarkPlugins={[remarkGfm]}
										components={{
											a: ({ href, children, ...props }) => {
												const isRelative =
													href &&
													!href.startsWith("http://") &&
													!href.startsWith("https://") &&
													!href.startsWith("mailto:") &&
													!href.startsWith("#");
												const resolvedHref = isRelative
													? `${githubRepoUrl(project.githubName)}/blob/HEAD/${href.replace(/^\.\//, "")}`
													: href;
												return (
													<a
														href={resolvedHref}
														target={
															resolvedHref?.startsWith("#")
																? undefined
																: "_blank"
														}
														rel={
															resolvedHref?.startsWith("#")
																? undefined
																: "noopener noreferrer"
														}
														{...props}
													>
														{children}
													</a>
												);
											},
										}}
									>
										{markdown}
									</ReactMarkdown>
								</div>
							)}

							{project.chromeStatsId && !loading && (
								<UsageTrends project={project} />
							)}
						</article>

						<aside className="ia-item-aside-stack" aria-label="Item details">
							<section className="ia-side-box ia-side-box--compact">
								{repoStats?.stars > 0 && (
									<p className="ia-side-box__stat">
										<span>{repoStats.stars.toLocaleString()}</span> Stars
									</p>
								)}
								{addonStats?.averageDailyUsers > 0 && (
									<p className="ia-side-box__stat">
										<span>{addonStats.averageDailyUsers.toLocaleString()}</span>{" "}
										Daily Users
									</p>
								)}
								{!(
									repoStats?.stars > 0 || addonStats?.averageDailyUsers > 0
								) && (
									<p className="ia-side-box__stat">
										<span>Open</span> Access
									</p>
								)}
							</section>

							<section className="ia-side-box">
								<h2 className="ia-side-box__title">Access options</h2>
								<ul className="ia-options-list">
									<li>
										<a
											href={githubRepoUrl(project.githubName)}
											target="_blank"
											rel="noopener noreferrer"
										>
											GITHUB REPOSITORY
										</a>
										<span className="ia-options-list__meta">source</span>
									</li>
									{project.addonId && (
										<li>
											<a
												href={amoAddonUrl(project.addonId)}
												target="_blank"
												rel="noopener noreferrer"
											>
												FIREFOX ADD-ON
											</a>
											<span className="ia-options-list__meta">AMO</span>
										</li>
									)}
									<li>
										<a
											href={project.githubContentPath}
											target="_blank"
											rel="noopener noreferrer"
										>
											RAW README
										</a>
										<span className="ia-options-list__meta">markdown</span>
									</li>
									<li>
										<RouterLink to="/projects">ALL PROJECTS</RouterLink>
										<span className="ia-options-list__meta">
											{projects.length} items
										</span>
									</li>
								</ul>
							</section>

							<section className="ia-side-box">
								<h2 className="ia-side-box__title">In Collections</h2>
								<ul className="ia-side-links">
									<li>
										<RouterLink to="/projects">Projects Ledger</RouterLink>
										<span aria-hidden="true">›</span>
									</li>
									<li>
										<RouterLink to="/gallery">Visual Archive</RouterLink>
										<span aria-hidden="true">›</span>
									</li>
									<li>
										<RouterLink to="/radar">Technology Holdings</RouterLink>
										<span aria-hidden="true">›</span>
									</li>
								</ul>
							</section>

							<section className="ia-side-box ia-side-box--compact">
								<h2 className="ia-side-box__title">Uploaded by</h2>
								<p className="ia-side-box__note">
									<a
										href={SITE_GITHUB_PROFILE}
										target="_blank"
										rel="noopener noreferrer"
									>
										moodynooby
									</a>{" "}
									· {repoStats?.year || "undated"}
								</p>
								<p className="ia-note" style={{ marginTop: "10px" }}>
									This item is available for reading. Whether it still runs is a
									separate collection.
								</p>
							</section>
						</aside>
					</div>

					<div style={{ marginTop: "24px" }}>
						<ProjectPager prevProject={prevProject} nextProject={nextProject} />
					</div>
				</main>
			</motion.div>

			<SiteFooter />

			{snackbarOpen && (
				<div
					style={{
						position: "fixed",
						bottom: "24px",
						right: "24px",
						background: "var(--color-text-primary)",
						color: "var(--color-background-surface)",
						padding: "10px 16px",
						fontSize: "0.8125rem",
						fontFamily: "var(--font-ui)",
						zIndex: 9999,
					}}
				>
					Item link copied. The archive remembers.
				</div>
			)}
		</div>
	);
}
