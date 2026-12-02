import PropTypes from "prop-types";
import Header from "@/components/Header";

const LEDGER_ROWS = [1, 2, 3];

export default function ProjectsSkeleton({ showAppBar = true }) {
	return (
		<div className="ia-page-shell">
			{showAppBar && <Header />}
			<main
				id="main-content"
				className={`ia-collection skeleton-page${showAppBar ? "" : " skeleton-page--flush"}`}
				role="status"
				aria-label="Loading projects"
			>
				<div className="ia-collection-head">
					<div className="skeleton skeleton--glyph" />
					<div className="ia-collection-head__body">
						<div className="skeleton skeleton--title" />
						<div className="skeleton skeleton--subtitle" />
					</div>
				</div>

				<div className="ia-collection-layout">
					<div className="ia-collection-main">
						<div className="skeleton skeleton--hero" />
						<div className="skeleton skeleton--line skeleton--line-70" />
						<div className="skeleton skeleton--line skeleton--line-55" />
						<div className="skeleton skeleton--heading" />

						{LEDGER_ROWS.map((row) => (
							<div key={row} className="skeleton-ledger-row">
								<div className="skeleton skeleton--thumb" />
								<div className="skeleton-ledger-row__body">
									<div className="skeleton skeleton--line skeleton--line-32" />
									<div className="skeleton skeleton--line skeleton--line-68" />
								</div>
							</div>
						))}
					</div>

					<div className="ia-collection-side">
						<div className="skeleton skeleton--panel" />
						<div className="skeleton skeleton--panel-sm" />
					</div>
				</div>
			</main>
		</div>
	);
}

ProjectsSkeleton.propTypes = {
	showAppBar: PropTypes.bool,
};
