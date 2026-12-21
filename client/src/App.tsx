// ============================================================
// APP: Rotas principais do site Mulheres na Ciência
// Design: Cosmos Noir — Descoberta Luminosa
// ============================================================

import { MotionConfig } from "framer-motion";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Universe from "./pages/Universe";
import Scientists from "./pages/Scientists";
import ScientistDetail from "./pages/ScientistDetail";
import Timeline from "./pages/Timeline";
import GenderScience from "./pages/GenderScience";
import Laboratory from "./pages/Laboratory";
import Quiz from "./pages/Quiz";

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
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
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
            <Router />
          </MotionConfig>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
