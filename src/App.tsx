import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import Blogs from "./pages/Blogs";
import NotFound from "./pages/NotFound";
import Dragon from "./pages/Dragon";
import Design from "./pages/Design";
import NextJsForBeginners from "./pages/blog/NextJsForBeginners";
import TransformersInAI from "./pages/blog/TransformersInAI";
import ReactNativeGuide from "./pages/blog/ReactNativeGuide";
import BeginnerWebDev from "./pages/blog/BeginnerWebDev";
import SystemsLowLevel from "./pages/blog/SystemsLowLevel";
import AlgorithmsBeyondDSA from "./pages/blog/AlgorithmsBeyondDSA";
import BackendDistributed from "./pages/blog/BackendDistributed";
import SecurityCoding from "./pages/blog/SecurityCoding";
import AIAdjacentConcepts from "./pages/blog/AIAdjacentConcepts";
import AdvancedJavaScript from "./pages/blog/AdvancedJavaScript";
import BuilderMindset from "./pages/blog/BuilderMindset";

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
            <Route path="/code" element={<Code />} />
            <Route path="/code/:owner/:repository" element={<RepositoryDetails />} />
            <Route path="/resumes" element={<Resumes />} />
            <Route path="/dragon" element={<Dragon />} />
            <Route path="/design" element={<Design />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
