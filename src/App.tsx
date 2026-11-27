import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Report from "./pages/Report";
import Admin from "./pages/Admin";
import About from "./pages/About";
import Privacy from "./pages/Privacy";
import ChildApp from "./pages/ChildApp";
import CounselorPortal from "./pages/CounselorPortal";
import CaseAuthorityPortal from "./pages/CaseAuthorityPortal";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <HashRouter>
        <Routes>
          {/* Main Website Home Landing Page as Default Route */}
          <Route path="/" element={<Index />} />
          <Route path="/home" element={<Index />} />
          
          {/* SafeSpeak Ecosystem Routes */}
          <Route path="/app" element={<ChildApp />} />
          <Route path="/child" element={<ChildApp />} />
          <Route path="/counselor" element={<CounselorPortal />} />
          <Route path="/case-portal" element={<CaseAuthorityPortal />} />
          <Route path="/authority" element={<CaseAuthorityPortal />} />

          {/* Voice Booth & Legacy Reporting */}
          <Route path="/report" element={<Report />} />
          <Route path="/booth" element={<Report />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/admin" element={<Admin />} />
          
          {/* Fallback to Home on unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
