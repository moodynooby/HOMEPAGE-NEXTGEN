import PropTypes from "prop-types";
import { Fragment } from "react";
import { Link } from "react-router-dom";

export default function CollectionHeader({
	title,
	eyebrow,
	description,
	meta = [],
	note,
	children,
}) {
	return (
		<section className="ia-collection-hero">
			<p className="ia-crumbs">
				<Link to="/">Archive</Link>
				<span className="sep">›</span>
				<span>Collections</span>
				<span className="sep">›</span>
				<span>{eyebrow}</span>
			</p>

			<div className="ia-collection-hero__grid">
				<div>
					<h1 className="ia-collection-title">{title}</h1>
					<p className="ia-collection-desc">{description}</p>
					{children}
				</div>

				{meta.length > 0 && (
					<aside className="ia-collection-aside">
						<h2 className="ia-collection-aside__title">Collection metadata</h2>
						<dl className="ia-meta-list">
							{meta.map((item) => (
								<Fragment key={item.label}>
									<dt>{item.label}</dt>
									<dd>{item.value}</dd>
								</Fragment>
							))}
						</dl>
					</aside>
				)}
			</div>

			{note && <p className="ia-note">{note}</p>}
		</section>
	);
}

CollectionHeader.propTypes = {
	title: PropTypes.string.isRequired,
	eyebrow: PropTypes.string.isRequired,
	description: PropTypes.string.isRequired,
	meta: PropTypes.arrayOf(
		PropTypes.shape({ label: PropTypes.string, value: PropTypes.string }),
	),
	note: PropTypes.string,
	children: PropTypes.node,
};
