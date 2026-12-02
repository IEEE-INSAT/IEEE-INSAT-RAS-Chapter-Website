import { useLayoutEffect } from "react";
import {
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigationType,
  type Location,
} from "react-router";
import { motion, useReducedMotion } from "motion/react";

import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

/** App shell: header, animated page area and footer around every page. */
export function RootLayout() {
  return (
    <>
      <SiteHeader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:border-2 focus:border-ink focus:bg-amber focus:px-4 focus:py-2 label-mono font-bold"
      >
        Skip to content
      </a>
      <PageFrame />
      <SiteFooter />
      {/* Must stay before <ScrollRestoration />: its effect has to run first. */}
      <InstantScrollOnNavigate />
      <ScrollRestoration getKey={scrollKey} />
    </>
  );
}

/**
 * React Router gives every page opened by a full load the same key ("default"), so opening a
 * shared link such as /impact#icra-2026 in a tab that already showed the site would restore that
 * earlier page's scroll position instead of jumping to the section. Those entries use their URL.
 */
function scrollKey(location: Location) {
  return location.key === "default" ? location.pathname + location.hash : location.key;
}

function PageFrame() {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  return (
    <motion.main
      id="main"
      key={pathname}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <Outlet />
    </motion.main>
  );
}

/**
 * The site scrolls smoothly (styles.css) for in-page anchors. When a link opens another page,
 * <ScrollRestoration /> scrolls to the top or to the #section; this turns smooth scrolling off for
 * that one jump so the new page appears in place instead of visibly scrolling up.
 */
function InstantScrollOnNavigate() {
  const location = useLocation();
  const navigationType = useNavigationType();
  useLayoutEffect(() => {
    if (navigationType === "POP") return;
    const root = document.documentElement;
    root.style.scrollBehavior = "auto";
    const frame = requestAnimationFrame(() => root.style.removeProperty("scroll-behavior"));
    return () => {
      cancelAnimationFrame(frame);
      root.style.removeProperty("scroll-behavior");
    };
  }, [location, navigationType]);
  return null;
}
