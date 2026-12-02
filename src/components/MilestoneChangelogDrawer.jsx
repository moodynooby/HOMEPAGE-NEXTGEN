import { Calendar, ExternalLink, GitCommit, X } from "lucide-react";
import PropTypes from "prop-types";
import { SITE_GITHUB_PROFILE } from "@/config/site";
import { getSocialEntry } from "@/content/socialLinks";

const GitHubIcon = getSocialEntry("github")?.Icon;

export default function MilestoneChangelogDrawer({
	activeMilestone,
	onClose,
	projectConfig = {},
}) {
	if (!activeMilestone) return null;

	const config = projectConfig[activeMilestone.project] || {};
	const accent = config.color || "var(--ia-link)";

	return (
		<div
			role="presentation"
			className="drawer-backdrop"
			onClick={(e) => {
				if (e.target === e.currentTarget) onClose();
			}}
		>
			<aside
				className="drawer"
				data-testid="milestone-drawer"
				role="dialog"
				aria-modal="true"
				aria-labelledby="drawer-title"
				tabIndex={-1}
				onKeyDown={(e) => {
					if (e.key === "Escape") onClose();
				}}
			>
				<div className="drawer__head">
					<div className="flex items-center gap-2">
						<span
							className="chip chip-sm chip--tag"
							style={{ "--accent": accent }}
						>
							{config.shortName || activeMilestone.project}
						</span>
						<span className="chip chip-sm chip--version">
							{activeMilestone.version}
						</span>
						<span className="chip chip-sm chip-primary">
							{activeMilestone.badge}
						</span>
					</div>

					<button
						type="button"
						onClick={onClose}
						aria-label="Close changelog drawer"
						data-testid="close-drawer"
						className="icon-btn"
					>
						<X size={16} />
					</button>
				</div>

				<div className="drawer__body">
					<p className="ia-meta">Release changelog &amp; architecture</p>

					<h3
						className="drawer__title"
						id="drawer-title"
						data-testid="drawer-title"
					>
						{activeMilestone.title}
					</h3>

					<div className="flex items-center gap-4 flex-wrap text-secondary mb-6">
						<div className="flex items-center gap-1">
							<Calendar size={14} />
							<span className="ia-meta">{activeMilestone.displayDate}</span>
						</div>
						<div className="flex items-center gap-1">
							{GitHubIcon && <GitHubIcon size={14} />}
							<span className="ia-meta">
								{config.repo || activeMilestone.project}
							</span>
						</div>
					</div>

					<div className="drawer__commit">
						<div className="flex items-center gap-2">
							<GitCommit size={18} className="text-secondary" />
							<div>
								<span className="ia-meta drawer__commit-label">
									Verified commit
								</span>
								<span className="drawer__hash">{activeMilestone.commit}</span>
							</div>
						</div>

						<a
							href={activeMilestone.commitUrl}
							target="_blank"
							rel="noopener noreferrer"
							data-testid="drawer-commit-link"
							aria-label="View commit on GitHub"
							className="btn btn-outlined btn-sm"
						>
							<span>View on GitHub</span>
							<ExternalLink size={13} />
						</a>
					</div>

					<p className="ia-meta drawer__label">Summary</p>
					<p className="ia-body drawer__summary">{activeMilestone.summary}</p>

					<p className="ia-meta drawer__label">
						Key deliverables &amp; changes
					</p>
					<div className="flex flex-col gap-2 mb-6">
						{(activeMilestone.details || []).map((detail) => (
							<div key={detail} className="drawer__detail">
								<span className="drawer__dot" style={{ "--accent": accent }} />
								<span className="ia-body">{detail}</span>
							</div>
						))}
					</div>

					{activeMilestone.breakingChanges && (
						<div className="drawer__breaking">
							<span className="drawer__breaking-label">
								Breaking changes &amp; schema updates
							</span>
							<span className="ia-body">{activeMilestone.breakingChanges}</span>
						</div>
					)}

					<p className="ia-meta drawer__label">Tags &amp; capabilities</p>
					<div className="drawer__tags">
						{(activeMilestone.tags || []).map((tag) => (
							<span key={tag} className="chip chip-sm">
								{tag}
							</span>
						))}
					</div>
				</div>

				<div className="drawer__foot">
					<button
						type="button"
						onClick={onClose}
						className="btn btn-outlined btn-sm"
					>
						Close
					</button>
					<a
						href={config.repoUrl || SITE_GITHUB_PROFILE}
						target="_blank"
						rel="noopener noreferrer"
						className="btn btn-contained btn-sm"
					>
						<span>Open repository</span>
						{GitHubIcon && <GitHubIcon size={14} />}
					</a>
				</div>
			</aside>
		</div>
	);
}

MilestoneChangelogDrawer.propTypes = {
	activeMilestone: PropTypes.object,
	onClose: PropTypes.func.isRequired,
	projectConfig: PropTypes.object,
};
