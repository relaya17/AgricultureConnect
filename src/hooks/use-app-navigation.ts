import { useNavigate } from "react-router-dom";
import { AppView, VIEW_PATHS } from "@/lib/app-views";

export function useAppNavigation() {
  const navigate = useNavigate();

  const goTo = (view: AppView) => {
    navigate(VIEW_PATHS[view]);
  };

  return {
    goTo,
    goToLanding: () => goTo("landing"),
    goToAuth: () => goTo("auth"),
    goToDashboard: () => goTo("dashboard"),
  };
}
