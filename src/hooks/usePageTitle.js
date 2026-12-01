import { useEffect } from "react";
import { SITE_DEFAULT_TITLE, SITE_TITLE } from "@/config/site";

export default function usePageTitle(title) {
	useEffect(() => {
		if (!title) return undefined;
		document.title = `${title} — ${SITE_TITLE}`;
		return () => {
			document.title = SITE_DEFAULT_TITLE;
		};
	}, [title]);
}
