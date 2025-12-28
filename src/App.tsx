import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import EarlyWarning from "./pages/EarlyWarning";
import Report from "./pages/Report";
import Expert from "./pages/Expert";
import LocalKnowledge from "./pages/LocalKnowledge";
import Student from "./pages/Student";
import Sustainability from "./pages/Sustainability";
import Future from "./pages/Future";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/early-warning" element={<EarlyWarning />} />
            <Route path="/report" element={<Report />} />
            <Route path="/expert" element={<Expert />} />
            <Route path="/local-knowledge" element={<LocalKnowledge />} />
            <Route path="/student" element={<Student />} />
            <Route path="/sustainability" element={<Sustainability />} />
            <Route path="/future" element={<Future />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
