import { Calendar, GitCommit } from "lucide-react";
import PropTypes from "prop-types";

export default function MilestoneCard({ milestone, proj, onOpen }) {
	const projectColor = proj.color || "var(--ia-ink-soft)";

	return (
		<div data-testid={`milestone-item-${milestone.id}`} className="milestone">
			<span className="milestone__dot" style={{ "--accent": projectColor }} />

			<div className="milestone__card">
				<button
					type="button"
					onClick={() => onOpen(milestone)}
					aria-label={`View release details for ${milestone.title}`}
					className="milestone__button"
				>
					<div className="milestone__head">
						<div className="flex items-center gap-2 flex-wrap">
							<span
								className="chip chip-sm chip--tag"
								style={{ "--accent": projectColor }}
							>
								{proj.shortName || milestone.project}
							</span>
							<span className="chip chip-sm chip--version">
								{milestone.version}
							</span>
							<span className="chip chip-sm chip-primary">
								{milestone.badge}
							</span>
						</div>

						<div className="flex items-center gap-1 text-secondary">
							<Calendar size={13} />
							<span className="ia-meta italic">{milestone.displayDate}</span>
						</div>
					</div>

					<h4 className="milestone__title">{milestone.title}</h4>

					<p className="milestone__summary">{milestone.summary}</p>

					<div className="milestone__foot">
						<div className="milestone__tags">
							{(milestone.tags || []).slice(0, 4).map((tag) => (
								<span key={tag} className="chip chip-sm">
									{tag}
								</span>
							))}
						</div>

						<div className="milestone__commit">
							<GitCommit size={14} />
							<span>{milestone.commit}</span>
						</div>
					</div>
				</button>
			</div>
		</div>
	);
}

MilestoneCard.propTypes = {
	milestone: PropTypes.object.isRequired,
	proj: PropTypes.object.isRequired,
	onOpen: PropTypes.func.isRequired,
};
