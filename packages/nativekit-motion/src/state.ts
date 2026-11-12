export type MotionPhase = "idle" | "loading" | "success" | "error" | "warning" | "info";
export type MotionPresentation = { label: string; tone: "muted" | "info" | "success" | "danger" | "warning"; loop: boolean };
export function motionPresentation(phase: MotionPhase): MotionPresentation {
  switch (phase) {
    case "loading": return { label: "Working", tone: "info", loop: true };
    case "success": return { label: "Completed", tone: "success", loop: false };
    case "error": return { label: "An error occurred", tone: "danger", loop: false };
    case "warning": return { label: "Needs attention", tone: "warning", loop: false };
    case "info": return { label: "Information", tone: "info", loop: false };
    default: return { label: "Ready", tone: "muted", loop: false };
  }
}
