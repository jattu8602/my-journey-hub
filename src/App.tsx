import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import SiteFooter from "./components/SiteFooter";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const Blogs = lazy(() => import("./pages/Blogs"));
const Dragon = lazy(() => import("./pages/Dragon"));
const Design = lazy(() => import("./pages/Design"));
const NextJsForBeginners = lazy(() => import("./pages/blog/NextJsForBeginners"));
const TransformersInAI = lazy(() => import("./pages/blog/TransformersInAI"));
const ReactNativeGuide = lazy(() => import("./pages/blog/ReactNativeGuide"));
const BeginnerWebDev = lazy(() => import("./pages/blog/BeginnerWebDev"));
const SystemsLowLevel = lazy(() => import("./pages/blog/SystemsLowLevel"));
const AlgorithmsBeyondDSA = lazy(() => import("./pages/blog/AlgorithmsBeyondDSA"));
const BackendDistributed = lazy(() => import("./pages/blog/BackendDistributed"));
const SecurityCoding = lazy(() => import("./pages/blog/SecurityCoding"));
const AIAdjacentConcepts = lazy(() => import("./pages/blog/AIAdjacentConcepts"));
const AdvancedJavaScript = lazy(() => import("./pages/blog/AdvancedJavaScript"));
const BuilderMindset = lazy(() => import("./pages/blog/BuilderMindset"));

const Work = lazy(() => import("./pages/Work"));
const Code = lazy(() => import("./pages/Code"));
const RepositoryDetails = lazy(() => import("./pages/RepositoryDetails"));
const Resumes = lazy(() => import("./pages/Resumes"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Navigation />
        <div id="main-content" tabIndex={-1}>
          <Suspense fallback={<p role="status" className="px-6 pt-24 text-muted-foreground">Loading page…</p>}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/experience" element={<Navigate to="/#journey" replace />} />
              <Route path="/certification" element={<Navigate to="/#certifications" replace />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/blog/nextjs-for-beginners" element={<NextJsForBeginners />} />
              <Route path="/blog/transformers-in-ai" element={<TransformersInAI />} />
              <Route path="/blog/react-native-guide" element={<ReactNativeGuide />} />
              <Route path="/blog/beginner-web-dev" element={<BeginnerWebDev />} />
              <Route path="/blog/systems-low-level" element={<SystemsLowLevel />} />
              <Route path="/blog/algorithms-beyond-dsa" element={<AlgorithmsBeyondDSA />} />
              <Route path="/blog/backend-distributed" element={<BackendDistributed />} />
              <Route path="/blog/security-coding" element={<SecurityCoding />} />
              <Route path="/blog/ai-adjacent-concepts" element={<AIAdjacentConcepts />} />
              <Route path="/blog/advanced-javascript" element={<AdvancedJavaScript />} />
              <Route path="/blog/builder-mindset" element={<BuilderMindset />} />
              <Route path="/work" element={<Work />} />
              <Route path="/code" element={<Code />} />
              <Route path="/code/:owner/:repository" element={<RepositoryDetails />} />
              <Route path="/resumes" element={<Resumes />} />
              <Route path="/dragon" element={<Dragon />} />
              <Route path="/design" element={<Design />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </div>
        <SiteFooter />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
