import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Index from "./pages/Index";
import Orcamentos from "./pages/Orcamentos";
import Movimentacoes from "./pages/Movimentacoes";
import Investimentos from "./pages/Investimentos";
import Financiamentos from "./pages/Financiamentos";
import Configuracoes from "./pages/Configuracoes";
import Calendario from "./pages/Calendario";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Index />} />
            <Route path="/orcamentos" element={<Orcamentos />} />
            <Route path="/calendario" element={<Calendario />} />
            <Route path="/movimentacoes" element={<Movimentacoes />} />
            <Route path="/investimentos" element={<Investimentos />} />
            <Route path="/financiamentos" element={<Financiamentos />} />
            <Route path="/configuracoes" element={<Configuracoes />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
