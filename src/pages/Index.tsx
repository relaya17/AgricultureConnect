import { useCallback, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import Dashboard from "@/components/Dashboard";
import GlobalConnect from "@/components/GlobalConnect";
import FarmManagement from "@/components/FarmManagement";
import Education from "@/components/Education";
import ChatSystem from "@/components/ChatSystem";
import Notifications from "@/components/Notifications";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import AIChatBot from "@/components/AIChatBot";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";
import GamificationSystem from "@/components/GamificationSystem";
import AdvancedAuthForm from "@/components/AdvancedAuthForm";
import LanguageSelector from "@/components/LanguageSelector";
import ABTestingDashboard from "@/components/ABTestingDashboard";
import { useAuth } from "@/contexts/AuthContext";
import { PATH_TO_VIEW, VIEW_PATHS } from "@/lib/app-views";

const Index = () => {
  const location = useLocation();
  const { isAuthenticated, completeLogin } = useAuth();
  const [isChatBotOpen, setIsChatBotOpen] = useState(false);

  const currentView = PATH_TO_VIEW[location.pathname] ?? "landing";

  const handleAuthSuccess = useCallback(
    (user: Parameters<typeof completeLogin>[0]) => {
      completeLogin(user);
    },
    [completeLogin]
  );

  if (currentView === "landing") {
    return (
      <div className="min-h-screen">
        <div className="fixed top-4 left-4 z-50">
          <LanguageSelector />
        </div>
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
        <PricingSection />
        <AIChatBot isOpen={isChatBotOpen} onToggle={() => setIsChatBotOpen(!isChatBotOpen)} />
      </div>
    );
  }

  if (currentView === "auth") {
    if (isAuthenticated) {
      return <Navigate to={VIEW_PATHS.dashboard} replace />;
    }

    return <AdvancedAuthForm onAuthSuccess={handleAuthSuccess} />;
  }

  if (!isAuthenticated) {
    return <Navigate to={VIEW_PATHS.auth} replace />;
  }

  switch (currentView) {
    case "analytics":
      return <AnalyticsDashboard />;
    case "gamification":
      return <GamificationSystem />;
    case "ab-testing":
      return <ABTestingDashboard />;
    case "global":
      return <GlobalConnect />;
    case "farm":
      return <FarmManagement />;
    case "education":
      return <Education />;
    case "chat":
      return <ChatSystem />;
    case "notifications":
      return <Notifications />;
    default:
      return <Dashboard />;
  }
};

export default Index;
