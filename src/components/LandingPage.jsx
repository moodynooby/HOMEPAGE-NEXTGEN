import { useState } from "react";
import { Link } from "react-router-dom";
import CollectionHeader from "@/components/CollectionHeader";
import FeaturedWork from "@/components/FeaturedWork";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import ProjectTimeline from "@/components/ProjectTimeline";
import SiteFooter from "@/components/SiteFooter";
import TechRadar from "@/components/TechRadar";
import { SITE_RESUME_URL, SITE_TITLE } from "@/config/site";
import projectsData from "@/content/projects.json";
import useLandingStats from "@/hooks/useLandingStats";
import { selectFeaturedProjects } from "@/utils/projects";

const META = [
	{ label: "Identifier", value: "collection:home" },
	{ label: "Creator", value: "Manas Doshi" },
	{ label: "Items", value: `${projectsData.length} catalogued` },
	{ label: "Mediatype", value: "software, image, dataset" },
	{ label: "Access", value: "open (please do not reshelve)" },
];

export default function LandingPage() {
	const [activeRadarProjects, setActiveRadarProjects] = useState([]);
	const { ledgerEntries, featuredMeta } = useLandingStats();

	return (
		<div className="ia-page-shell">
			<Header />
			<main className="site-main" id="main-content">
				<div className="ia-collection">
					<CollectionHeader
						eyebrow="Home"
						title={SITE_TITLE}
						description="A working archive of software, experiments, and visual records. Everything is catalogued, most of it runs, and nothing has been thrown away."
						meta={META}
						note="The finding aid is complete. The finding aid is also mostly vibes. Records are described to the best of our ability and the worst of our memory."
					>
						<div className="ia-hero__stats">
							{ledgerEntries.map((entry) => (
								<div key={entry.label}>
									<p className="ia-hero__stat-value">{entry.value}</p>
									<p className="ia-hero__stat-label">{entry.label}</p>
								</div>
							))}
						</div>
						<div className="ia-hero__actions">
							<Link className="btn btn-primary" to="/projects">
								Browse the collection
							</Link>
							<a
								className="btn btn-outlined"
								href={SITE_RESUME_URL}
								target="_blank"
								rel="noopener noreferrer"
							>
								View resume
							</a>
							<Link className="btn btn-outlined" to="/links">
								Contact
							</Link>
						</div>
					</CollectionHeader>

					<section className="ia-section">
						<div className="ia-section-header">
							<p className="ia-section-kicker">Collection</p>
							<h2 className="ia-section-title">Featured items</h2>
							<p className="ia-section-note">
								{selectFeaturedProjects(projectsData).length} of{" "}
								{projectsData.length} items · metadata incomplete
							</p>
						</div>
						<div className="ia-section-body">
							<FeaturedWork
								featuredMeta={featuredMeta}
								activeRadarProjects={activeRadarProjects}
								embedded
							/>
						</div>
					</section>

					<section className="ia-section">
						<div className="ia-section-header">
							<p className="ia-section-kicker">Dataset</p>
							<h2 className="ia-section-title">Technology holdings</h2>
						</div>
						<p className="ia-section-body editorial-meta">
							An interactive assessment of the technologies I adopt, trial,
							assess, or hold. The Hold ring is a retirement home with excellent
							Wi-Fi.
						</p>
						<div className="ia-section-body">
							<TechRadar
								showAppBar={false}
								onActiveBlipChange={(blip) =>
									setActiveRadarProjects(blip ? blip.projects : [])
								}
							/>
						</div>
					</section>

					<section className="ia-section">
						<div className="ia-section-header">
							<p className="ia-section-kicker">Accession log</p>
							<h2 className="ia-section-title">Recent additions</h2>
						</div>
						<p className="ia-section-body editorial-meta">
							Chronological accession records and release changelogs across the
							collection. Dates are approximate; the archivist was busy.
						</p>
						<div className="ia-section-body">
							<ProjectTimeline limit={5} compact />
						</div>
					</section>

					<section className="ia-section">
						<div className="ia-section-header">
							<p className="ia-section-kicker">Visual archive</p>
							<h2 className="ia-section-title">Digitized media</h2>
						</div>
						<p className="ia-section-body editorial-meta">
							Photographs and kinetic studies, preserved for the record. None of
							them have been color-corrected, because history is not a filter.
						</p>
						<Gallery limit={4} showAppBar={false} />
					</section>

					<p className="ia-section editorial-meta" style={{ margin: 0 }}>
						End of collection. The rest is still in the backlog, where all
						archives keep their finest work.
					</p>
				</div>
			</main>
			<SiteFooter />
		</div>
	);
}
