import { useEffect, Suspense, lazy } from "react";
import { Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { MargProvider } from "./contexts/MargContext";
import { Layout } from "./components/Layout";
import Landing from "./pages/Landing";

const Home = lazy(() => import("./pages/Home"));
const Discover = lazy(() => import("./pages/Discover"));
const Workspace = lazy(() => import("./pages/Workspace"));
const Explore = lazy(() => import("./pages/Explore"));
const SectorPage = lazy(() => import("./pages/SectorPage"));
const CareerPage = lazy(() => import("./pages/CareerPage"));
const Quiz = lazy(() => import("./pages/Quiz"));
const Businesses = lazy(() => import("./pages/Businesses"));
const BusinessDetail = lazy(() => import("./pages/BusinessDetail"));
const Jobs = lazy(() => import("./pages/Jobs"));
const Government = lazy(() => import("./pages/Government"));
const CategoryPage = lazy(() => import("./pages/CategoryPage"));
const Compare = lazy(() => import("./pages/Compare"));
const MyPlan = lazy(() => import("./pages/MyPlan"));
const Roadmaps = lazy(() => import("./pages/Roadmaps"));
const Opportunities = lazy(() => import("./pages/Opportunities"));
const Employers = lazy(() => import("./pages/Employers"));
const NotFound = lazy(() => import("./pages/NotFound"));

function Fallback() {
  return (
    <div className="container flex min-h-[50vh] items-center justify-center py-16">
      <p className="text-sm font-semibold text-muted-foreground">Unfolding the map…</p>
    </div>
  );
}

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/discover" component={Discover} />
      <Route path="/workspace" component={Workspace} />
      <Route path="/home" component={Home} />
      <Route path="/explore" component={Explore} />
      <Route path="/sector/:id" component={SectorPage} />
      <Route path="/career/:serial" component={CareerPage} />
      <Route path="/quiz" component={Quiz} />
      <Route path="/businesses" component={Businesses} />
      <Route path="/business/:id" component={BusinessDetail} />
      <Route path="/jobs" component={Jobs} />
      <Route path="/government" component={Government} />
      <Route path="/compare" component={Compare} />
      <Route path="/my-plan" component={MyPlan} />
      <Route path="/roadmaps" component={Roadmaps} />
      <Route path="/opportunities" component={Opportunities} />
      <Route path="/employers" component={Employers} />
      <Route path="/railway" component={CategoryPage} />
      <Route path="/engineering" component={CategoryPage} />
      <Route path="/medical" component={CategoryPage} />
      <Route path="/transport" component={CategoryPage} />
      <Route path="/ai" component={CategoryPage} />
      <Route path="/creator" component={CategoryPage} />
      <Route path="/music-dance" component={CategoryPage} />
      <Route path="/skilled" component={CategoryPage} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <MargProvider>
            <Layout>
              <Suspense fallback={<Fallback />}>
                <>
                <ScrollToTop />
                <Router />
              </>
              </Suspense>
            </Layout>
          </MargProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
