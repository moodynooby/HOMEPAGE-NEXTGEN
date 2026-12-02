import PropTypes from "prop-types";
import { chromeStatsTrendsUrl } from "@/config/site";

export default function UsageTrends({ project }) {
	return (
		<div className="usage">
			<h2 className="ia-subheading mb-4">Usage trends</h2>
			<div className="usage__frame">
				<iframe
					src={chromeStatsTrendsUrl(project.chromeStatsId)}
					title={`${project.githubName} usage trends`}
					className="usage__iframe"
				/>
			</div>
			<p className="ia-meta usage__note">
				Live usage and rating data provided by Chrome-Stats.
			</p>
		</div>
	);
}

UsageTrends.propTypes = {
	project: PropTypes.object.isRequired,
};
