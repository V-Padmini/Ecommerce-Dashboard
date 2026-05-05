import { Component } from "react";
import type { ReactNode } from "react";
import { logger } from "../services/logger";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: string | null;
}

class ErrorBoundary extends Component<Props, State> {

  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error: error.message
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    logger.error("UI Crash", {
      message: error.message,
      stack: error.stack,
      componentStack: info.componentStack
    });
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: "20px" }}>
          <h2>Something went wrong</h2>
          <p>{this.state.error}</p>

          <button onClick={this.handleRetry}>
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;