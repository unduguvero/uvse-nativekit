import React from "react";
import { View } from "react-native";
import { Button } from "../buttons/button";
import { NKText } from "../layouts/surface";
import { StateView } from "./screens";

export interface ErrorBoundaryProps {
  children: React.ReactNode;
  onError?: (error: Error, info: React.ErrorInfo) => void;
  renderFallback?: (retry: () => void) => React.ReactNode;
}
interface ErrorBoundaryState { failed: boolean }
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false };
  static getDerivedStateFromError(): ErrorBoundaryState { return { failed: true }; }
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    this.props.onError?.(error, info);
  }
  reset = () => this.setState({ failed: false });
  render() {
    if (this.state.failed) return this.props.renderFallback?.(this.reset)
      ?? <StateView state="error" title="Something went wrong"
        message="This section encountered an error. Try again."
        actionLabel="Retry" onAction={this.reset} fullScreen />;
    return this.props.children;
  }
}
