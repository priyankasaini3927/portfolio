import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, retryCount: 0 };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an exception:", error, errorInfo);
  }

  handleRetry = () => {
    if (typeof this.props.onRetry === 'function') {
      this.props.onRetry();
    }
    this.setState((prev) => ({
      hasError: false,
      error: null,
      retryCount: prev.retryCount + 1,
    }));
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full p-8 rounded-3xl bg-[#0d101d]/90 border border-purple-500/30 text-white flex flex-col items-center justify-center text-center">
          <div className="text-xl font-heading font-semibold mb-2 text-purple-300">
            {this.props.fallbackTitle || "Section Preview Available"}
          </div>
          <p className="text-sm text-slate-300 max-w-md mb-4">
            {this.props.fallbackMessage || "An error occurred while rendering this 3D spatial component. The content remains safe."}
          </p>
          <button
            onClick={this.handleRetry}
            className="px-4 py-2 rounded-full bg-purple-500/20 border border-purple-400/40 text-xs font-medium text-purple-200 hover:bg-purple-500/30 transition-all cursor-pointer"
          >
            Retry Rendering
          </button>
        </div>
      );
    }

    return <React.Fragment key={this.state.retryCount}>{this.props.children}</React.Fragment>;
  }
}
