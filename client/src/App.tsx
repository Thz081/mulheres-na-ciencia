// ============================================================
// APP: Rotas principais do site Mulheres na Ciência
// Design: Cosmos Noir — Descoberta Luminosa
// ============================================================

import { lazy, Suspense } from "react";
import { MotionConfig } from "framer-motion";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
const NotFound = lazy(() => import("./pages/NotFound"));
const Home = lazy(() => import("./pages/Home"));
const Universe = lazy(() => import("./pages/Universe"));
const Scientists = lazy(() => import("./pages/Scientists"));
const ScientistDetail = lazy(() => import("./pages/ScientistDetail"));
const Timeline = lazy(() => import("./pages/Timeline"));
const GenderScience = lazy(() => import("./pages/GenderScience"));
const Laboratory = lazy(() => import("./pages/Laboratory"));
const Quiz = lazy(() => import("./pages/Quiz"));

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/universo" component={Universe} />
      <Route path="/cientistas" component={Scientists} />
      <Route path="/cientistas/:slug" component={ScientistDetail} />
      <Route path="/linha-do-tempo" component={Timeline} />
      <Route path="/genero-e-ciencia" component={GenderScience} />
      <Route path="/laboratorio" component={Laboratory} />
      <Route path="/quiz" component={Quiz} />
      <Route path="/404"><NotFound /></Route>
      <Route><NotFound /></Route>
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <MotionConfig reducedMotion="user">
            <Suspense fallback={<p role="status" className="min-h-screen bg-black text-white p-8">Carregando página…</p>}>
              <Router />
            </Suspense>
          </MotionConfig>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
