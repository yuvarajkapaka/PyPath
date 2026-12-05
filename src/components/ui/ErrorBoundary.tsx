import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  /** What to show instead of the crashed children. `reset` clears the error and renders the children again. */
  fallback: (reset: () => void, error: Error) => ReactNode;
  /** When this changes, a caught error is cleared (e.g. the page's path). */
  resetKey?: unknown;
  children: ReactNode;
}

interface State {
  error: Error | null;
  key: unknown;
}

/** Catches render errors (including a lazy chunk that failed to download) below it. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null, key: this.props.resetKey };

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { error };
  }

  static getDerivedStateFromProps(props: Props, state: State): Partial<State> | null {
    return props.resetKey !== state.key ? { error: null, key: props.resetKey } : null;
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn("[PyPath] caught by ErrorBoundary:", error.message, info.componentStack?.split("\n")[1]?.trim());
  }

  reset = () => this.setState({ error: null });

  render() {
    return this.state.error ? this.props.fallback(this.reset, this.state.error) : this.props.children;
  }
}

/** True when the error is a lazily loaded file that failed to download (offline, or an old version after an update). */
export function isChunkError(e: Error) {
  return /dynamically imported module|Importing a module script failed|error loading dynamically|ChunkLoadError/i.test(e.message);
}
