export type ScreenState = "loading" | "empty" | "error" | "success"
  | "offline" | "unauthorized" | "partial_success" | "maintenance" | "session_expired";
export const defaultStateCopy: Record<ScreenState, { title: string; message: string }> = {
  loading: { title: "Loading", message: "Preparing your information…" },
  empty: { title: "Nothing here yet", message: "Items will appear here once available." },
  error: { title: "Unable to complete the request", message: "Try again or contact support if the issue persists." },
  success: { title: "Completed", message: "Your operation has finished successfully." },
  offline: { title: "You are offline", message: "Check your connection to continue." },
  unauthorized: { title: "Access restricted", message: "You do not have permission for this action." },
  partial_success: { title: "Some items need attention", message: "Review the incomplete items before retrying." },
  maintenance: { title: "Temporarily unavailable", message: "The service is undergoing maintenance." },
  session_expired: { title: "Session expired", message: "Sign in again to continue securely." },
};
