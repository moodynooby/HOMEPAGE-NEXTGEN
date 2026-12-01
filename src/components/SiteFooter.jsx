import { SITE_RESUME_URL } from "@/config/site";
import socialLinks from "@/content/socialLinks.json";

export default function SiteFooter() {
	return (
		<footer className="site-footer" role="contentinfo">
			<div className="site-footer__inner">
				<div className="site-footer__links">
					{socialLinks.map((item) => (
						<a
							key={item.id}
							href={item.link}
							target={item.id === "email" ? undefined : "_blank"}
							rel={item.id === "email" ? undefined : "noopener noreferrer"}
						>
							{item.alt}
						</a>
					))}
					<a href={SITE_RESUME_URL} target="_blank" rel="noopener noreferrer">
						Resume
					</a>
				</div>
				<div className="site-footer__meta">
					<span>Manas Doshi · Personal Archive</span>
					<span>Not affiliated with the Internet Archive.</span>
				</div>
			</div>
		</footer>
	);
}
