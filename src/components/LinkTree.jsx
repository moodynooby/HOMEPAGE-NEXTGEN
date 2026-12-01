import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import PropTypes from "prop-types";
import { Link, useSearchParams } from "react-router-dom";
import CollectionHeader from "@/components/CollectionHeader";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { socialEntries } from "@/content/socialLinks";
import usePageTitle from "@/hooks/usePageTitle";

function LinkRow({ link, alt, Icon }) {
	return (
		<a
			href={link}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`Open ${alt} in a new tab`}
			className="link-tree-row"
		>
			<span className="flex text-secondary">
				{Icon && <Icon size={20} strokeWidth={1.5} />}
			</span>
			<span className="link-tree-label">{alt}</span>
			<ArrowUpRight size={18} strokeWidth={1.5} className="directory-arrow" />
		</a>
	);
}

LinkRow.propTypes = {
	link: PropTypes.string.isRequired,
	alt: PropTypes.string.isRequired,
	Icon: PropTypes.elementType,
};

export default function LinkTree() {
	usePageTitle("Directory");
	const shouldReduceMotion = useReducedMotion();
	const [searchParams] = useSearchParams();
	const linksOnly = searchParams.get("view") === "links";

	return (
		<div className="ia-page-shell">
			{!linksOnly && <Header />}

			<main
				className="ia-collection"
				id="main-content"
				style={
					linksOnly
						? { maxWidth: "620px", paddingTop: "36px", paddingBottom: "36px" }
						: undefined
				}
			>
				{linksOnly && (
					<p className="ia-crumbs" style={{ marginBottom: "16px" }}>
						<Link to="/">← Archive</Link>
					</p>
				)}
				{!linksOnly && (
					<motion.div
						initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						transition={
							shouldReduceMotion ? { duration: 0 } : { duration: 0.5 }
						}
					>
						<CollectionHeader
							eyebrow="Directory"
							title="Connected Profiles"
							description="A directory of places where my work, writing, and ongoing projects can be found. All links point outward, as is traditional for archives that have given up on keeping things."
							meta={[
								{ label: "Identifier", value: "collection:directory" },
								{
									label: "Entries",
									value: `${socialEntries.length} external links`,
								},
								{ label: "Mediatype", value: "directory" },
								{ label: "Rights", value: "varies by destination" },
							]}
							note="We are not responsible for the content of external sites. We are barely responsible for the content of this one."
						/>
					</motion.div>
				)}

				<div className="directory-container">
					<div>
						{socialEntries.map((social, index) => (
							<motion.div
								key={social.alt}
								initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
								animate={{ opacity: 1, y: 0 }}
								transition={
									shouldReduceMotion
										? { duration: 0 }
										: { delay: index * 0.05, duration: 0.4 }
								}
							>
								<LinkRow
									link={social.link}
									alt={social.alt}
									Icon={social.Icon}
								/>
							</motion.div>
						))}
					</div>
				</div>
			</main>

			{!linksOnly && <SiteFooter />}
		</div>
	);
}
