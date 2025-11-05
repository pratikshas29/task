import React from 'react';
import { useNavigate } from 'react-router-dom';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error details
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({
      error,
      errorInfo,
    });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      // Render custom fallback UI
      return (
        <ErrorFallbackWrapper
          error={this.state.error}
          errorInfo={this.state.errorInfo}
          onReset={this.handleReset}
        />
      );
    }

    return this.props.children;
  }
}

// Error Fallback Component Wrapper (to use hooks)
function ErrorFallbackWrapper({ error, errorInfo, onReset }) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-6 bg-gray-50">
      <div className="max-w-2xl w-full">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Something went wrong
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          An unexpected error occurred. Please try again or contact support if
          the problem persists.
        </p>
        
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-left">
            <h2 className="text-lg font-semibold text-red-800 mb-2">
              Error Details:
            </h2>
            <p className="text-sm text-red-700 mb-2">
              <strong>Error:</strong> {error.toString()}
            </p>
            {errorInfo && (
              <details className="mt-2">
                <summary className="cursor-pointer text-sm text-red-600 hover:text-red-800">
                  Stack Trace
                </summary>
                <pre className="mt-2 text-xs text-red-600 overflow-auto max-h-60 p-2 bg-red-100 rounded">
                  {errorInfo.componentStack}
                </pre>
              </details>
            )}
          </div>
        )}

        <div className="flex gap-4 justify-center">
          <button
            onClick={onReset}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Try Again
          </button>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default ErrorBoundary;

