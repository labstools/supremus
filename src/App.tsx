import { useEffect, useState, lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { SpeedInsights } from "@vercel/speed-insights/react";

const AdminPage = lazy(() => import("./pages/admin/AdminPage"));


const queryClient = new QueryClient();

const App = () => {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setBooting(false);
    }, 200); // tempo ideal: 400–700ms

    return () => clearTimeout(timer);
  }, []);

  if (booting) {
    return <SplashScreen />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/admin" element={
              <Suspense fallback={<div className="min-h-screen grid place-items-center text-gray-400 text-sm">Carregando...</div>}>
                <AdminPage />
              </Suspense>
            } />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
         <SpeedInsights />
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

function SplashScreen() {
  return (
    <div className="h-screen w-full grid place-items-center px-4">
      <div className="flex flex-col items-center gap-2 animate-in fade-in slide-in-from-bottom-1 duration-90">
        
        <span className="text-gray-700 text-sm sm:text-base font-medium">
          Carregando...
        </span>

        <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  );
}

