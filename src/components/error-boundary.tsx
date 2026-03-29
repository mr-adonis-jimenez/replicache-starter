import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Todo app error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={containerStyle}>
          <h2 style={{ color: "#c0392b", marginBottom: "8px" }}>
            Something went wrong
          </h2>
          <p style={{ color: "#666", marginBottom: "16px" }}>
            {this.state.error?.message ?? "An unexpected error occurred."}
          </p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            style={buttonStyle}
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const containerStyle: React.CSSProperties = {
  padding: "40px 20px",
  textAlign: "center",
  background: "#fff",
  borderRadius: "4px",
  margin: "20px",
};

const buttonStyle: React.CSSProperties = {
  padding: "8px 24px",
  fontSize: "14px",
  background: "#3498db",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};

export default ErrorBoundary;
