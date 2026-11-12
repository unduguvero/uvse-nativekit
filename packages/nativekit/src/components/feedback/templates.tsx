import React from "react";
import { StateView } from "./screens";
import type { ScreenState } from "../../utils/states";

type Props = Omit<React.ComponentProps<typeof StateView>, "state" | "fullScreen">;
export function StateCard({ state, ...props }: Props & { state: ScreenState }) {
  return <StateView state={state} {...props} fullScreen={false} />;
}
export const LoadingCard = (props: Props) => <StateCard state="loading" {...props} />;
export const EmptyCard = (props: Props) => <StateCard state="empty" {...props} />;
export const ErrorCard = (props: Props) => <StateCard state="error" {...props} />;
export const SuccessCard = (props: Props) => <StateCard state="success" {...props} />;
export const OfflineScreen = (props: Props) => <StateView state="offline" {...props} fullScreen />;
export const UnauthorizedScreen = (props: Props) => <StateView state="unauthorized" {...props} fullScreen />;
export const PartialSuccessScreen = (props: Props) => <StateView state="partial_success" {...props} fullScreen />;
export const MaintenanceScreen = (props: Props) => <StateView state="maintenance" {...props} fullScreen />;
export const SessionExpiredScreen = (props: Props) => <StateView state="session_expired" {...props} fullScreen />;
