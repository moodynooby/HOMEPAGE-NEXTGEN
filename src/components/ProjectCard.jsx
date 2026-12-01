import {
	ArrowRight,
	Bookmark,
	Bug,
	Download,
	FolderGit2,
	HardDrive,
	Star,
	Tag,
} from "lucide-react";
import { motion } from "motion/react";
import PropTypes from "prop-types";
import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { useBookmarksContext } from "@/contexts/BookmarksContext";
import useProjectHealth from "@/hooks/useProjectHealth";

const ACTIVE_PROJECT_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;

function LedgerThumb({ src }) {
	const [failed, setFailed] = useState(!src);

	if (failed) {
		return (
			<span className="ledger-thumb__fallback" aria-hidden="true">
				<FolderGit2 size={24} strokeWidth={1.25} />
			</span>
		);
	}

	return (
		<img src={src} alt="" loading="lazy" onError={() => setFailed(true)} />
	);
}

LedgerThumb.propTypes = {
	src: PropTypes.string,
};

export default function ProjectCard({
	project,
	entryNumber,
	isMobile,
	shouldReduceMotion,
	year,
}) {
	const { isBookmarked, toggleBookmark } = useBookmarksContext();
	const bookmarked = isBookmarked(project.githubName);
	const label = bookmarked ? "Remove bookmark" : "Bookmark project";
	const { data: health } = useProjectHealth(project.githubName);

	const isRecent =
		health?.pushed_at &&
		Date.now() - new Date(health.pushed_at).getTime() <
			ACTIVE_PROJECT_WINDOW_MS;
	const statusColor = isRecent
		? "var(--color-status-active)"
		: "var(--color-status-maintenance)";
	const statusLabel = isRecent ? "Active" : "Maintenance";
	return (
		<motion.div
			initial={shouldReduceMotion ? false : { y: 16, opacity: 0 }}
			whileInView={shouldReduceMotion ? undefined : { y: 0, opacity: 1 }}
			viewport={{ once: true }}
			transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45 }}
		>
			<RouterLink
				to={`/projects/${project.githubName}`}
				aria-label={`Open project ${project.githubName}`}
				className="ledger-row"
			>
				{!isMobile && (
					<span className="ledger-no">
						No. {String(entryNumber).padStart(2, "0")}
					</span>
				)}

				<div className="ledger-thumb">
					<LedgerThumb src={project.githubImg} />
				</div>

				<div className="ledger-info">
					<h5 className="ledger-title">
						{project.githubName}
						{health && (
							<span
								title={statusLabel}
								style={{ display: "inline-flex", alignItems: "center" }}
							>
								<span
									className="status-dot"
									style={{ backgroundColor: statusColor }}
								/>
							</span>
						)}
					</h5>

					<p className="ledger-desc">{project.tagline}</p>

					<div className="ledger-meta">
						<span className="text-accent">{project.category}</span>
						<span className="text-secondary">
							{year}
							{project.language ? ` · ${project.language}` : ""}
						</span>
						{project.stars > 0 && (
							<span className="ledger-meta-item">
								<Star size={12} strokeWidth={1.5} color="var(--color-accent)" />
								<span>{project.stars}</span>
							</span>
						)}
						{project.addonMetadata && (
							<span className="ledger-meta-item">
								<Download
									size={12}
									strokeWidth={1.5}
									color="var(--color-accent)"
								/>
								<span>
									{project.addonMetadata.averageDailyUsers.toLocaleString()}{" "}
									{project.addonMetadata.averageDailyUsers === 1
										? "user"
										: "users"}
								</span>
							</span>
						)}
						{health?.latestRelease && (
							<span className="ledger-meta-item">
								<Tag size={12} strokeWidth={1.5} />
								<span>{health.latestRelease}</span>
							</span>
						)}
						{health?.openIssues !== undefined && (
							<span className="ledger-meta-item">
								<Bug size={12} strokeWidth={1.5} />
								<span>
									{health.openIssues} issue{health.openIssues !== 1 ? "s" : ""}
								</span>
							</span>
						)}
						{health?.size > 0 && (
							<span className="ledger-meta-item">
								<HardDrive size={12} strokeWidth={1.5} />
								<span>{(health.size / 1024).toFixed(1)} MB</span>
							</span>
						)}
					</div>
				</div>

				<button
					type="button"
					onClick={(e) => {
						e.preventDefault();
						toggleBookmark(project.githubName);
					}}
					aria-label={label}
					className={`ledger-bookmark-btn ${bookmarked ? "active" : ""}`}
				>
					<Bookmark
						size={18}
						strokeWidth={1.5}
						fill={bookmarked ? "currentColor" : "none"}
					/>
				</button>

				<div className="ledger-arrow">
					<ArrowRight size={18} strokeWidth={1.5} />
				</div>
			</RouterLink>
		</motion.div>
	);
}

ProjectCard.propTypes = {
	project: PropTypes.object.isRequired,
	entryNumber: PropTypes.number,
	isMobile: PropTypes.bool,
	shouldReduceMotion: PropTypes.bool,
	year: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};
