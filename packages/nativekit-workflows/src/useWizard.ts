import { useCallback, useMemo, useState } from "react";

export type WizardStep = {
  id: string; label: string; description?: string; optional?: boolean;
  validate?: () => boolean | Promise<boolean>;
};
export type WizardOptions = {
  steps: readonly WizardStep[];
  initialIndex?: number;
  onFinish?: () => void | Promise<void>;
};
/** UI controller only. Never substitutes for API approval, persistence or business validation. */
export function useWizard({ steps, initialIndex = 0, onFinish }: WizardOptions) {
  const [index, setIndex] = useState(Math.max(0, Math.min(initialIndex, steps.length - 1)));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [completed, setCompleted] = useState<readonly string[]>([]);
  const [finished, setFinished] = useState(false);
  const currentStep = steps[index];
  const back = useCallback(() => {
    if (busy) return;
    setError(null);
    setIndex((value) => Math.max(0, value - 1));
  }, [busy]);
  const next = useCallback(async () => {
    if (busy || !currentStep || finished) return false;
    setBusy(true);
    setError(null);
    try {
      const valid = await currentStep.validate?.();
      if (valid === false) {
        setError("Complete the required information before continuing.");
        return false;
      }
      if (index === steps.length - 1) {
        await onFinish?.(); // Only successful consumer confirmation marks completion.
        setFinished(true);
      } else {
        setIndex((value) => Math.min(value + 1, steps.length - 1));
      }
      setCompleted((previous) => previous.includes(currentStep.id) ? previous : [...previous, currentStep.id]);
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to continue. Try again.");
      return false;
    } finally {
      setBusy(false);
    }
  }, [busy, currentStep, finished, index, onFinish, steps.length]);
  const progress = steps.length > 0 ? completed.length / steps.length : 0;
  return useMemo(() => ({
    index, currentStep, total: steps.length, busy, error, completed, finished, progress,
    next, back, goTo: (nextIndex: number) => {
      if (busy || nextIndex < 0 || nextIndex > index) return;
      setIndex(nextIndex); setError(null);
    },
  }), [index, currentStep, steps.length, busy, error, completed, finished, progress, next, back]);
}
