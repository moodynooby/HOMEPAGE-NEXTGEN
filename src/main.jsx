import { MotionConfig } from "motion/react";
import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import "./index.css";
import "./theme/ia.css";
import CommandPalette from "@/components/CommandPalette";
import ErrorBoundary from "@/components/ErrorBoundary";
import RouteLoader from "@/components/RouteLoader";
import { BookmarksContextProvider } from "@/contexts/BookmarksContext";
import { APP_ROUTES } from "@/routes";

const AppContent = () => (
	<BrowserRouter>
		<MotionConfig>
			<CommandPalette>
				<ErrorBoundary>
					<Suspense fallback={<RouteLoader />}>
						<Routes>
							{APP_ROUTES.map((route) => {
								const Page = route.component;
								return (
									<Route
										key={route.path}
										path={route.path}
										element={<Page />}
									/>
								);
							})}
						</Routes>
					</Suspense>
				</ErrorBoundary>
			</CommandPalette>
		</MotionConfig>
	</BrowserRouter>
);

const root = createRoot(document.getElementById("root"));

root.render(
	<StrictMode>
		<BookmarksContextProvider>
			<AppContent />
		</BookmarksContextProvider>
	</StrictMode>,
);
