export type AppView =
  | "landing"
  | "auth"
  | "dashboard"
  | "analytics"
  | "gamification"
  | "ab-testing"
  | "global"
  | "farm"
  | "education"
  | "chat"
  | "notifications";

export const VIEW_PATHS: Record<AppView, string> = {
  landing: "/",
  auth: "/auth",
  dashboard: "/dashboard",
  analytics: "/analytics",
  gamification: "/gamification",
  "ab-testing": "/ab-testing",
  global: "/global",
  farm: "/farm",
  education: "/education",
  chat: "/chat",
  notifications: "/notifications",
};

export const PATH_TO_VIEW: Record<string, AppView> = {
  "/": "landing",
  "/auth": "auth",
  "/dashboard": "dashboard",
  "/analytics": "analytics",
  "/gamification": "gamification",
  "/ab-testing": "ab-testing",
  "/global": "global",
  "/farm": "farm",
  "/education": "education",
  "/chat": "chat",
  "/notifications": "notifications",
};

export const APP_VIEW_PATHS = Object.values(VIEW_PATHS);
