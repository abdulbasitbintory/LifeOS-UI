import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { useAuthStore } from "@/stores/authStore";
import ChatBot from "react-chatbotify";
import MentalInboxChatBot from "./components/ChatBot";

const Login = lazy(() => import("./pages/Login"));
const Dashboard = lazy(() => import("./pages/Index"));
const FlowState = lazy(() => import("./pages/FlowState"));
const ContextAuditor = lazy(() => import("./pages/ContextAuditor"));
const EnergyPlanner = lazy(() => import("./pages/EnergyPlanner"));
const MentalInbox = lazy(() => import("./pages/MentalInbox"));
const LocationTracker = lazy(() => import("./pages/LocationTracker"));
const LifeBalance = lazy(() => import("./pages/LifeBalance"));
const SettingsPage = lazy(() => import("./pages/Settings"));
const AdminPanel = lazy(() => import("./pages/AdminPanel"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const Loading = () => (
  <div className="flex items-center justify-center h-full min-h-[200px]">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const LoginGuard = () => {
  const { isAuthenticated } = useAuthStore();
  if (isAuthenticated) return <Navigate to="/" replace />;
  return <Suspense fallback={<Loading />}><Login /></Suspense>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/login" element={<LoginGuard />} />
            <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/flow" element={<FlowState />} />
              <Route path="/context" element={<ContextAuditor />} />
              <Route path="/energy" element={<EnergyPlanner />} />
              <Route path="/inbox" element={<MentalInbox />} />
              <Route path="/location" element={<LocationTracker />} />
              <Route path="/balance" element={<LifeBalance />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/chatbot" element={<MentalInboxChatBot />} />
              <Route path="/admin" element={<ProtectedRoute adminOnly><AdminPanel /></ProtectedRoute>} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
