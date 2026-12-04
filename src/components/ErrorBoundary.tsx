import {Component, type ErrorInfo, type ReactNode} from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: null,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected display error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Spiced Spoon render error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetLocalAndReload = () => {
    try {
      window.localStorage.removeItem('spiced-spoon-draft-v2');
      window.localStorage.removeItem('spiced-spoon-published-v2');
      window.localStorage.removeItem('spiced-spoon-draft-v1');
      window.localStorage.removeItem('spiced-spoon-published-v1');
      window.localStorage.removeItem('spiced-spoon-theme');
    } catch {
      // Ignore storage access errors
    }
    window.location.href = '/';
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[#faf7f2] text-[#1c1917] dark:bg-[#121110] dark:text-[#f4efe6]">
        <div className="max-w-md w-full rounded-2xl border border-[#e5ddd0] dark:border-[#332e29] bg-white dark:bg-[#1b1917] p-8 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6b1d2f] dark:text-[#d4af63]">
            Spiced Spoon
          </p>
          <h1 className="font-display text-2xl font-semibold">
            Something went wrong loading this page
          </h1>
          <p className="text-sm text-[#57534e] dark:text-[#b6aea2] leading-relaxed">
            {this.state.errorMessage ??
              'Please reload the page. If the issue persists after local browser edits, you can reset cached browser drafts below.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              type="button"
              onClick={this.handleReload}
              className="px-5 py-2.5 rounded-lg bg-[#6b1d2f] text-[#faf7f2] text-sm font-semibold hover:bg-[#531523] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
            <button
              type="button"
              onClick={this.handleResetLocalAndReload}
              className="px-5 py-2.5 rounded-lg border border-[#e5ddd0] dark:border-[#332e29] text-sm font-medium hover:bg-[#f3ede4] dark:hover:bg-[#24211e] transition-colors cursor-pointer"
            >
              Reset Local Drafts
            </button>
          </div>
        </div>
      </div>
    );
  }
}
