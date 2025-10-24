import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeProvider } from "next-themes";
import { AppSidebar } from "@/components/AppSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import Dashboard from "./pages/Dashboard";
import Monitoring from "./pages/Monitoring";
import CostAnalysis from "./pages/CostAnalysis";
import CarbonTracker from "./pages/CarbonTracker";
import Insights from "./pages/Insights";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <SidebarProvider>
            <div className="min-h-screen flex w-full bg-background">
              <AppSidebar />
              <div className="flex-1 flex flex-col">
                <header className="h-12 border-b border-border bg-background flex items-center px-6 sticky top-0 z-10">
                  <SidebarTrigger className="mr-4" />
                  <div className="flex items-center justify-between flex-1">
                    <h1 className="text-xs font-medium tracking-wide text-foreground uppercase">
                      EcoSup
                    </h1>
                    <div className="flex items-center gap-4">
                      <div className="text-xs text-muted-foreground font-mono">
                        {new Date().toLocaleDateString()}
                      </div>
                      <ThemeToggle />
                    </div>
                  </div>
                </header>
              <main className="flex-1 p-6 overflow-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/monitoring" element={<Monitoring />} />
                  <Route path="/cost" element={<CostAnalysis />} />
                  <Route path="/carbon" element={<CarbonTracker />} />
                  <Route path="/insights" element={<Insights />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </div>
          </SidebarProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
