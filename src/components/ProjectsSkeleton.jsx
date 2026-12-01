import PropTypes from "prop-types";
import Header from "@/components/Header";

export default function ProjectsSkeleton({ showAppBar = true }) {
	return (
		<div className="ia-page-shell">
			{showAppBar && <Header />}
			<main
				id="main-content"
				className="ia-collection"
				style={{ paddingTop: showAppBar ? "22px" : 0, minHeight: "70vh" }}
				role="status"
				aria-label="Loading projects"
			>
				<div className="ia-collection-head">
					<div className="skeleton" style={{ width: 34, height: 34 }} />
					<div className="ia-collection-head__body">
						<div
							className="skeleton"
							style={{ width: 180, height: 30, marginBottom: 8 }}
						/>
						<div className="skeleton" style={{ width: 110, height: 15 }} />
					</div>
				</div>

				<div className="ia-collection-layout">
					<div className="ia-collection-main">
						<div
							className="skeleton"
							style={{ width: "100%", height: 126, marginBottom: 18 }}
						/>
						<div
							className="skeleton"
							style={{ width: "70%", height: 15, marginBottom: 8 }}
						/>
						<div
							className="skeleton"
							style={{ width: "55%", height: 15, marginBottom: 26 }}
						/>
						<div
							className="skeleton"
							style={{ width: 280, height: 26, marginBottom: 20 }}
						/>
						{[1, 2, 3].map((item) => (
							<div
								key={item}
								style={{
									display: "flex",
									gap: 14,
									padding: "14px 0",
									borderTop: "1px solid var(--color-border)",
								}}
							>
								<div
									className="skeleton"
									style={{ width: 64, height: 64, flexShrink: 0 }}
								/>
								<div
									style={{
										flex: 1,
										display: "flex",
										flexDirection: "column",
										gap: 8,
									}}
								>
									<div
										className="skeleton"
										style={{ width: "32%", height: 16 }}
									/>
									<div
										className="skeleton"
										style={{ width: "68%", height: 14 }}
									/>
								</div>
							</div>
						))}
					</div>

					<div className="ia-collection-side">
						<div className="skeleton" style={{ width: "100%", height: 162 }} />
						<div className="skeleton" style={{ width: "100%", height: 138 }} />
					</div>
				</div>
			</main>
		</div>
	);
}

ProjectsSkeleton.propTypes = {
	showAppBar: PropTypes.bool,
};
