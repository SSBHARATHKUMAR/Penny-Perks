import React, { Suspense, useEffect, useRef } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SiteLayout from "./components/SiteLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Career from "./pages/Career";
import NotFound from "./pages/NotFound";
import { usePrefersReducedMotion } from "./motion/primitives";
import MotionSystem from "./motion/MotionSystem";

gsap.registerPlugin(ScrollTrigger);

// Route-level code splitting for everything except the homepage shell.
const Home = React.lazy(() => import("./pages/Home"));
const ProductsIndex = React.lazy(() => import("./pages/Products").then((m) => ({ default: m.ProductsIndex })));
const PosPage = React.lazy(() => import("./pages/Products").then((m) => ({ default: m.PosPage })));
const LmsPage = React.lazy(() => import("./pages/Products").then((m) => ({ default: m.LmsPage })));
const RestaurantsPage = React.lazy(() => import("./pages/Solutions").then((m) => ({ default: m.RestaurantsPage })));
const EducationPage = React.lazy(() => import("./pages/Solutions").then((m) => ({ default: m.EducationPage })));
const Services = React.lazy(() => import("./pages/Services"));
const Customers = React.lazy(() => import("./pages/Customers"));
const About = React.lazy(() => import("./pages/About"));
const Team = React.lazy(() => import("./pages/Team"));
const Technology = React.lazy(() => import("./pages/Technology"));
const Careers = React.lazy(() => import("./pages/Careers"));
const Contact = React.lazy(() => import("./pages/Contact"));
const Pricing = React.lazy(() => import("./pages/Pricing"));
const PrivacyPage = React.lazy(() => import("./pages/Legal").then((m) => ({ default: m.PrivacyPage })));
const TermsPage = React.lazy(() => import("./pages/Legal").then((m) => ({ default: m.TermsPage })));
const RefundsPage = React.lazy(() => import("./pages/Legal").then((m) => ({ default: m.RefundsPage })));
const NewsPage = React.lazy(() => import("./pages/NewsBlog").then((m) => ({ default: m.NewsPage })));
const BlogPage = React.lazy(() => import("./pages/NewsBlog").then((m) => ({ default: m.BlogPage })));
const Trust = React.lazy(() => import("./pages/Trust"));

const AdminLogin = React.lazy(() => import("./pages/AdminLogin"));
const AdminDashboard = React.lazy(() => import("./pages/AdminDashboard"));
const ClientLogin = React.lazy(() => import("./pages/ClientLogin"));
const ClientDashboard = React.lazy(() => import("./pages/ClientDashboard"));
const SetPassword = React.lazy(() => import("./pages/SetPassword"));
const ForgotPassword = React.lazy(() => import("./pages/ForgotPassword"));

function Fallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-5">
      <p className="text-sm" style={{ color: "#A3A3A3" }}>Loading…</p>
    </div>
  );
}

/** Cinematic page-enter transition (enter-only: refresh/direct URLs stay instant). */
function PageShell({ children }) {
  const location = useLocation();
  const reduced = usePrefersReducedMotion();
  return (
    <motion.div
      key={location.pathname}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0.12 : 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const publicRoute = (element) => (
  <SiteLayout>
    <PageShell>
      <Suspense fallback={<Fallback />}>{element}</Suspense>
    </PageShell>
  </SiteLayout>
);

const portalRoute = (element) => (
  <PageShell>
    <Suspense fallback={<Fallback />}>{element}</Suspense>
  </PageShell>
);

function App() {
  const location = useLocation();
  const reduced = usePrefersReducedMotion();
  const lenisRef = useRef(null);

  /* Lenis smooth scrolling — lazily loaded, skipped for reduced motion
     and whenever the environment can't support it (e.g. test DOMs). */
  useEffect(() => {
    if (reduced) return;
    let disposed = false;
    let raf = 0;
    let lenis = null;
    (async () => {
      try {
        const { default: LenisCtor } = await import("lenis");
        if (disposed) return;
        lenis = new LenisCtor({ duration: 1.15, smoothWheel: true });
        lenisRef.current = lenis;
        // Keep GSAP ScrollTrigger in step with Lenis' smoothed scroll position.
        lenis.on("scroll", ScrollTrigger.update);
        const loop = (time) => {
          lenis.raf(time);
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        ScrollTrigger.refresh();
      } catch {
        lenis = null; // native scrolling remains fully usable
      }
    })();
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      try { lenis?.off?.("scroll", ScrollTrigger.update); } catch { /* noop */ }
      try { lenis?.destroy(); } catch { /* already gone */ }
      lenisRef.current = null;
    };
  }, [reduced]);

  /* SPA owns scroll position (no browser restoration fighting Lenis/intro). */
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  }, []);

  /* New page → start at the top (instant, no animated jump) and let
     ScrollTrigger recalculate once the route's lazy content has mounted. */
  useEffect(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    const timer = setTimeout(() => ScrollTrigger.refresh(), 260);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [location.pathname]);

  return (
    <>
      <MotionSystem />
      <div className="grain-overlay" aria-hidden="true" />
      <Routes>
      {/* Public site */}
      <Route path="/" element={publicRoute(<Home />)} />
      <Route path="/products" element={publicRoute(<ProductsIndex />)} />
      <Route path="/products/pos" element={publicRoute(<PosPage />)} />
      <Route path="/products/lms" element={publicRoute(<LmsPage />)} />
      <Route path="/solutions/restaurants" element={publicRoute(<RestaurantsPage />)} />
      <Route path="/solutions/education" element={publicRoute(<EducationPage />)} />
      <Route path="/services" element={publicRoute(<Services />)} />
      <Route path="/customers" element={publicRoute(<Customers />)} />
      <Route path="/about" element={publicRoute(<About />)} />
      <Route path="/team" element={publicRoute(<Team />)} />
      <Route path="/technology" element={publicRoute(<Technology />)} />
      <Route path="/careers" element={publicRoute(<Careers />)} />
      <Route path="/career" element={<Career />} />
      <Route path="/contact" element={publicRoute(<Contact />)} />
      <Route path="/pricing" element={publicRoute(<Pricing />)} />
      <Route path="/privacy" element={publicRoute(<PrivacyPage />)} />
      <Route path="/terms" element={publicRoute(<TermsPage />)} />
      <Route path="/refunds" element={publicRoute(<RefundsPage />)} />
      <Route path="/news" element={publicRoute(<NewsPage />)} />
      <Route path="/blog" element={publicRoute(<BlogPage />)} />
      <Route path="/trust" element={publicRoute(<Trust />)} />

      {/* Portals */}
      <Route path="/admin/login" element={portalRoute(<AdminLogin />)} />
      <Route
        path="/admin/dashboard"
        element={portalRoute(
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        )}
      />
      <Route path="/client/login" element={portalRoute(<ClientLogin />)} />
      <Route
        path="/client/dashboard"
        element={portalRoute(
          <ProtectedRoute role="client">
            <ClientDashboard />
          </ProtectedRoute>
        )}
      />
      <Route path="/client/set-password" element={portalRoute(<SetPassword />)} />
      <Route path="/client/reset-password" element={portalRoute(<SetPassword />)} />
      <Route path="/forgot-password" element={portalRoute(<ForgotPassword />)} />

      {/* Legacy / convenience redirects */}
      <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
      <Route path="/client" element={<Navigate to="/client/login" replace />} />
      <Route path="/dashboard" element={<Navigate to="/client/dashboard" replace />} />

      <Route path="*" element={publicRoute(<NotFound />)} />
      </Routes>
    </>
  );
}

export default App;
