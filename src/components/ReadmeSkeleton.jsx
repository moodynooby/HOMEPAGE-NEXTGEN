/**
 * README loading placeholder. Mirrors the rhythm of rendered markdown: one
 * heading, then body lines, a subheading, more body.
 */
export default function ReadmeSkeleton() {
	return (
		<div
			className="readme-skeleton"
			role="status"
			aria-label="Loading project documentation"
		>
			<div className="skeleton skeleton--doc-title" />
			<div className="skeleton skeleton--doc-line" />
			<div className="skeleton skeleton--doc-line" />
			<div className="skeleton skeleton--doc-line skeleton--doc-line-70" />
			<div className="skeleton skeleton--doc-heading" />
			<div className="skeleton skeleton--doc-line" />
			<div className="skeleton skeleton--doc-line skeleton--doc-line-85" />
		</div>
	);
}
