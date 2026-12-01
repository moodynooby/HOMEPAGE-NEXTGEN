import PropTypes from "prop-types";
import { Suspense } from "react";

export default function LandingSection({
	id,
	title,
	description,
	loadingLabel,
	children,
}) {
	return (
		<section className="editorial-container ia-landing-section" id={id}>
			<h2>{title}</h2>
			<p>{description}</p>
			<Suspense
				fallback={
					<div
						style={{
							display: "flex",
							justifyContent: "center",
							padding: "3rem 0",
						}}
						role="status"
						aria-label={loadingLabel}
					>
						<div className="spinner" />
					</div>
				}
			>
				{children}
			</Suspense>
		</section>
	);
}

LandingSection.propTypes = {
	id: PropTypes.string.isRequired,
	title: PropTypes.string.isRequired,
	description: PropTypes.string.isRequired,
	loadingLabel: PropTypes.string.isRequired,
	children: PropTypes.node.isRequired,
};
