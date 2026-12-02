import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import CollectionHeader from "@/components/CollectionHeader";
import FeaturedWork from "@/components/FeaturedWork";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import ProjectTimeline from "@/components/ProjectTimeline";
import SiteFooter from "@/components/SiteFooter";
import TechRadar from "@/components/TechRadar";
import { SECTION_IDS } from "@/config/sections";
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

function Section({ id, kicker, title, note, children }) {
	return (
		<section className="ia-section" id={id}>
			<div className="ia-section-header">
				<p className="ia-section-kicker">{kicker}</p>
				<h2 className="ia-section-title">{title}</h2>
				{note && <p className="ia-section-note">{note}</p>}
			</div>
			{children}
		</section>
	);
}

Section.propTypes = {
	id: PropTypes.string.isRequired,
	kicker: PropTypes.string.isRequired,
	title: PropTypes.string.isRequired,
	note: PropTypes.string,
	children: PropTypes.node.isRequired,
};

export default function LandingPage() {
	const [activeRadarProjects, setActiveRadarProjects] = useState([]);
	const { ledgerEntries, featuredMeta } = useLandingStats();
	const location = useLocation();

	// The command palette navigates here with a section id; scroll once mounted.
	useEffect(() => {
		const target = location.state?.scrollTo;
		if (!target) return;
		document.getElementById(target)?.scrollIntoView({ block: "start" });
	}, [location.state]);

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

					<Section
						id={SECTION_IDS.projects}
						kicker="Collection"
						title="Featured items"
						note={`${selectFeaturedProjects(projectsData).length} of ${projectsData.length} items · metadata incomplete`}
					>
						<div className="ia-section-body">
							<FeaturedWork
								featuredMeta={featuredMeta}
								activeRadarProjects={activeRadarProjects}
							/>
						</div>
					</Section>

					<Section
						id={SECTION_IDS.radar}
						kicker="Dataset"
						title="Technology holdings"
					>
						<p className="ia-section-body ia-meta">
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
					</Section>

					<Section
						id={SECTION_IDS.timeline}
						kicker="Accession log"
						title="Recent additions"
					>
						<p className="ia-section-body ia-meta">
							Chronological accession records and release changelogs across the
							collection. Dates are approximate; the archivist was busy.
						</p>
						<div className="ia-section-body">
							<ProjectTimeline limit={5} compact />
						</div>
					</Section>

					<Section
						id={SECTION_IDS.gallery}
						kicker="Visual archive"
						title="Digitized media"
					>
						<p className="ia-section-body ia-meta">
							Photographs and kinetic studies, preserved for the record. None of
							them have been color-corrected, because history is not a filter.
						</p>
						<Gallery limit={4} showAppBar={false} />
					</Section>

					<p className="ia-section ia-meta ia-collection__end">
						End of collection. The rest is still in the backlog, where all
						archives keep their finest work.
					</p>
				</div>
			</main>
			<SiteFooter />
		</div>
	);
}
