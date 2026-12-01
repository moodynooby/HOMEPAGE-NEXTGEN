import { AdvancedImage, AdvancedVideo } from "@cloudinary/react";
import { motion } from "motion/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Video from "yet-another-react-lightbox/plugins/video";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import CollectionHeader from "@/components/CollectionHeader";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import usePageTitle from "@/hooks/usePageTitle";
import {
	cld,
	fetchAllMediaByTag,
	fullImageUrl,
	thumbnailImage,
	videoUrl,
} from "@/utils/cloudinary";

const GALLERY_TAG = "gallery";

export default function Gallery({ limit, showAppBar = true }) {
	usePageTitle(showAppBar ? "The Visual Archive" : null);
	const [media, setMedia] = useState([]);
	const [loading, setLoading] = useState(true);
	const [lightboxOpen, setLightboxOpen] = useState(false);
	const [lightboxIndex, setLightboxIndex] = useState(0);

	const slides = media.map((item) =>
		item.resource_type === "image"
			? { src: fullImageUrl(item.public_id) }
			: {
					type: "video",
					sources: [
						{
							src: videoUrl(item.public_id),
							type: "video/mp4",
						},
					],
					poster: fullImageUrl(`${item.public_id}.jpg`),
				},
	);

	const handleMediaClick = (index) => {
		setLightboxIndex(index);
		setLightboxOpen(true);
	};

	useEffect(() => {
		async function loadMedia() {
			const data = await fetchAllMediaByTag(GALLERY_TAG);
			setMedia(limit ? data.slice(0, limit) : data);
			setLoading(false);
		}
		loadMedia();
	}, [limit]);

	if (loading) {
		return (
			<p className="editorial-meta" style={{ padding: "1.5rem 0" }}>
				Loading digitized media…
			</p>
		);
	}

	const isCompactGrid = media.length > 0 && media.length <= 3;

	const grid = (
		<div
			className={`gallery-grid${isCompactGrid ? " gallery-grid--compact" : ""}`}
		>
			{media.map((item, index) => {
				const isLarge = !isCompactGrid && (index % 7 === 0 || index % 11 === 0);
				const isTall = !isCompactGrid && index % 5 === 0;
				const imageWidth = isLarge ? 800 : 400;
				const imageHeight = isTall ? 800 : isLarge ? 600 : 400;
				const itemLabel = `${item.resource_type === "video" ? "Moving image" : "Still image"} (${new Date(item.created_at).getFullYear()})`;

				const cldMedia = thumbnailImage(
					item.public_id,
					imageWidth,
					imageHeight,
				);

				return (
					<motion.div
						key={item.public_id}
						role="button"
						tabIndex={0}
						aria-label={`Open ${itemLabel} in lightbox`}
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						viewport={{ once: true }}
						transition={{
							duration: 0.4,
							delay: Math.min(index, 8) * 0.03,
						}}
						onClick={() => handleMediaClick(index)}
						onKeyDown={(event) => {
							if (event.key === "Enter" || event.key === " ") {
								event.preventDefault();
								handleMediaClick(index);
							}
						}}
						className={`gallery-item ${isLarge ? "large" : isTall ? "tall" : ""}`}
					>
						{item.resource_type === "image" ? (
							<AdvancedImage cldImg={cldMedia} />
						) : (
							<AdvancedVideo
								cldVid={cld.video(item.public_id)}
								autoPlay
								loop
								muted
								playsInline
							/>
						)}

						<div className="gallery-caption">
							<span className="overline">
								{item.resource_type === "video"
									? "Moving image"
									: "Still image"}
								{" · "}
								{new Date(item.created_at).getFullYear()}
							</span>
						</div>

						{item.resource_type === "video" && (
							<span className="badge gallery-video-badge">▶</span>
						)}
					</motion.div>
				);
			})}
		</div>
	);

	const lightbox = (
		<Lightbox
			open={lightboxOpen}
			close={() => setLightboxOpen(false)}
			index={lightboxIndex}
			slides={slides}
			plugins={[Video, Thumbnails]}
			thumbnails={{ position: "bottom", width: 120, height: 80 }}
			video={{
				controls: true,
				autoPlay: false,
				loop: false,
				muted: false,
				playsInline: true,
			}}
		/>
	);

	if (!showAppBar) {
		return (
			<>
				<div className="gallery-section-embedded">{grid}</div>
				{lightbox}
			</>
		);
	}

	return (
		<div className="ia-page-shell">
			<Header />
			<main className="ia-collection" id="main-content">
				<CollectionHeader
					eyebrow="Visual Archive"
					title="The Visual Archive"
					description="Photographs and kinetic studies, preserved for the record. None of them have been color-corrected, because history is not a filter."
					meta={[
						{ label: "Identifier", value: "collection:visual-archive" },
						{ label: "Items", value: `${media.length} digitized` },
						{ label: "Mediatype", value: "image, moving image" },
						{ label: "Rights", value: "probably mine" },
					]}
					note="Digitized at 300 dpi by a scanner that has seen things. The raccoon operating it has been let go. The images have not been retouched, and neither have we."
				/>
				<div className="gallery-section">{grid}</div>
			</main>
			<SiteFooter />
			{lightbox}
		</div>
	);
}

Gallery.propTypes = {
	limit: PropTypes.number,
	showAppBar: PropTypes.bool,
};
