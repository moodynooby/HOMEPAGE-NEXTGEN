import { useKBar } from "kbar";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ARCHIVE_SVG, CLOSE_SVG } from "@/components/SiteGlyphs";
import { SITE_RESUME_URL } from "@/config/site";

const NAV_LINKS = [
	{ label: "HOME", to: "/" },
	{ label: "PROJECTS", to: "/projects" },
	{ label: "GALLERY", to: "/gallery" },
	{ label: "DIRECTORY", to: "/links" },
];

const SUBNAV_LINKS = [
	{ label: "Tech Radar", to: "/radar" },
	{
		label: "Firefox Add-ons",
		href: "https://addons.mozilla.org/en-US/firefox/user/17859963/",
	},
	{ label: "Résumé", href: SITE_RESUME_URL },
	{ label: "Email", href: "mailto:doshimanas27@gmail.com", sameTab: true },
];

function isActivePath(pathname, to) {
	return to === "/" ? pathname === "/" : pathname.startsWith(to);
}

export default function Header() {
	const [mobileOpen, setMobileOpen] = useState(false);
	const location = useLocation();
	const { query } = useKBar();
	const [lastPath, setLastPath] = useState(location.pathname);

	if (lastPath !== location.pathname) {
		setLastPath(location.pathname);
		setMobileOpen(false);
	}

	useEffect(() => {
		const onKeyDown = (event) => {
			if (event.key === "Escape") setMobileOpen(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, []);

	const openSearch = () => {
		setMobileOpen(false);
		query.toggle();
	};

	return (
		<header className="ia-topnav site-topnav">
			<a href="#main-content" className="skip-link">
				Skip to main content
			</a>
			<div className="ia-topnav__bar">
				<button
					type="button"
					className="ia-hamburger"
					aria-label={mobileOpen ? "Close menu" : "Open menu"}
					aria-expanded={mobileOpen}
					onClick={() => setMobileOpen((open) => !open)}
				>
					<span className="ia-hamburger__icon" aria-hidden="true">
						{mobileOpen ? CLOSE_SVG : ARCHIVE_SVG.hamburger}
					</span>
				</button>

				<Link className="ia-brand" to="/" aria-label="Manas Archive home">
					<span className="ia-brand__mark" aria-hidden="true">
						{ARCHIVE_SVG.logo}
					</span>
					<span className="ia-site-wordmark" aria-hidden="true">
						<span>Manas&apos;</span>
						<span>Archive</span>
					</span>
				</Link>

				<nav className="ia-topnav__media" aria-label="Primary">
					{NAV_LINKS.map((item) => {
						const active = isActivePath(location.pathname, item.to);
						return (
							<Link
								key={item.to}
								to={item.to}
								className={`site-nav__item${active ? " is-active" : ""}`}
								aria-current={active ? "page" : undefined}
							>
								{item.label}
							</Link>
						);
					})}
				</nav>

				<div className="ia-topnav__search">
					<button
						type="button"
						className="ia-topnav__search-trigger site-search-trigger"
						onClick={openSearch}
						aria-label="Search the archive"
					>
						<span className="ia-topnav__search-icon" aria-hidden="true">
							{ARCHIVE_SVG.search}
						</span>
						<span className="ia-topnav__search-label">Search</span>
					</button>
				</div>

				<div className="ia-topnav__right">
					<Link
						className="ia-topnav__account"
						to="/links?view=links"
						title="Links directory"
						aria-label="Links directory"
					>
						<span className="ia-topnav__account-icon" aria-hidden="true">
							{ARCHIVE_SVG.user}
						</span>
						<span className="ia-sr-only">Links directory</span>
					</Link>
				</div>
			</div>

			<nav className="site-subnav" aria-label="Collections">
				<ul className="site-subnav__list">
					{SUBNAV_LINKS.map((item) => (
						<li key={item.label}>
							{item.href ? (
								<a
									className="site-subnav__link"
									href={item.href}
									target={item.sameTab ? undefined : "_blank"}
									rel={item.sameTab ? undefined : "noopener noreferrer"}
								>
									{item.label}
								</a>
							) : (
								<Link
									to={item.to}
									className={`site-subnav__link${isActivePath(location.pathname, item.to) ? " is-active" : ""}`}
								>
									{item.label}
								</Link>
							)}
						</li>
					))}
				</ul>
			</nav>

			<div
				className={`ia-topnav__mobile${mobileOpen ? " is-open" : ""}`}
				hidden={!mobileOpen}
			>
				<div className="ia-topnav__mobile-inner">
					{NAV_LINKS.map((item) => {
						const active = isActivePath(location.pathname, item.to);
						return (
							<Link
								key={item.to}
								to={item.to}
								className={`ia-topnav__mobile-link${active ? " is-active" : ""}`}
								aria-current={active ? "page" : undefined}
								onClick={() => setMobileOpen(false)}
							>
								{item.label}
							</Link>
						);
					})}
					<button
						type="button"
						className="ia-topnav__mobile-link site-mobile-search"
						onClick={openSearch}
					>
						SEARCH
					</button>
				</div>
			</div>
		</header>
	);
}
