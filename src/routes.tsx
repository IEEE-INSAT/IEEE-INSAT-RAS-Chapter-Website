import { Navigate, type RouteObject } from "react-router";

import { RootLayout } from "@/components/layout/RootLayout";
import { RouteError } from "@/components/layout/RouteError";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { EventsPage } from "@/pages/EventsPage";
import { HomePage } from "@/pages/HomePage";
import { ImpactPage } from "@/pages/ImpactPage";
import { JoinPage } from "@/pages/JoinPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

/**
 * Addresses of the previous ras-insat.ieee.tn site, sent to the page that now covers the same
 * content so old links and bookmarks keep working.
 */
export const legacyRedirects: Record<string, string> = {
  activities: "/events",
  "activities/:slug": "/events",
  awards: "/impact",
  nrw: "/events#nrw",
  community: "/events#gallery",
  newsletter: "/",
  shop: "/",
};

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "events", element: <EventsPage /> },
      { path: "impact", element: <ImpactPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "join", element: <JoinPage /> },
      ...Object.entries(legacyRedirects).map(([path, to]) => ({
        path,
        element: <Navigate to={to} replace />,
      })),
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];
