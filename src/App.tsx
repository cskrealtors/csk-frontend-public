import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

// Public pages
const HomePage = lazy(() => import("./pages/public/HomePage"));
const PublicAboutPage = lazy(() => import("./pages/public/AboutPage"));
const PublicPropertiesPage = lazy(
  () => import("./pages/public/PropertiesPage"),
);
const CompletedProjectsPage = lazy(
  () => import("./pages/public/CompletedProjectsPage"),
);
const OngoingProjectsPage = lazy(
  () => import("./pages/public/OngoingProjectsPage"),
);
const UpcomingProjectsPage = lazy(
  () => import("./pages/public/UpcomingProjectsPage"),
);
const OpenPlotsPage = lazy(() => import("./pages/public/OpenPlotsPage"));

const ContactPage = lazy(() => import("./pages/public/ContactPage"));
const ProjectDetailsPage = lazy(
  () => import("./pages/public/ProjectDetailsPage"),
);
const OpenPlotsDetails = lazy(() => import("./pages/public/OpenPlotsDetails"));

import PrivacyPolicy from "./pages/public/PrivacyPolicy";
import TermsOfService from "./pages/public/TermsOfService";
import PublicSkeleton from "./pages/public/PublicSkeleton";
import ScrollToTop from "./ScrollToTop";
import OpenLandsPage from "./pages/public/OpenLandPage";
import Careers from "./pages/public/Careers";
import OpenLandDetails from "./pages/public/OpenLandDetails";
import NotFound from "./NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      refetchOnMount: false,
      refetchInterval: false,
      refetchOnWindowFocus: false,
      retry: 1,
    },
    mutations: {
      retry: false,
    },
  },
});

const PublicSuspenseWrapper = () => (
  <Suspense fallback={<PublicSkeleton />}>
    <Outlet />
  </Suspense>
);

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} position="bottom" />
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicSuspenseWrapper />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/public/about" element={<PublicAboutPage />} />
              <Route
                path="/public/property"
                element={<PublicPropertiesPage />}
              />
              <Route
                path="/public/completed-projects"
                element={<CompletedProjectsPage />}
              />
              <Route
                path="/public/ongoing-projects"
                element={<OngoingProjectsPage />}
              />
              <Route
                path="/public/upcoming-projects"
                element={<UpcomingProjectsPage />}
              />
              <Route path="/public/open-plots" element={<OpenPlotsPage />} />
              <Route path="/public/open-lands" element={<OpenLandsPage />} />
              <Route path="/public/careers" element={<Careers />} />
              <Route
                path="/public/privacy-policy"
                element={<PrivacyPolicy />}
              />
              <Route
                path="/public/terms-of-service"
                element={<TermsOfService />}
              />
              {/* ✅ ADD THIS HERE */}
              <Route
                path="/public/openLand/:id"
                element={<OpenLandDetails />}
              />
              <Route
                path="/public/openPlot/:id"
                element={<OpenPlotsDetails />}
              />
              {/* <Route path= "/public/open-land" element={<OpenLandProperties />}/> */}
              {/* <Route path="/public/open-land" element={<OpenLandProperties />} /> */}
              <Route path="/public/contact" element={<ContactPage />} />

              <Route
                path="/public/project/:id"
                element={<ProjectDetailsPage />}
              />
              {/* <Route path="/kanban" element={<Kanban />} /> */}
              {/* <Route path="/department" element={<Department />} /> */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
