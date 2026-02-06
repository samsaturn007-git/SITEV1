import { Component } from 'react';
import { Home, RefreshCw } from 'lucide-react';

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary caught:', error, errorInfo);
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center px-6 bg-background">
                    <div className="max-w-lg mx-auto text-center">
                        <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-8">
                            <span className="text-4xl">⚠️</span>
                        </div>
                        <h1 className="text-3xl font-serif font-bold text-primary mb-4">
                            Something went wrong
                        </h1>
                        <p className="text-secondary mb-8">
                            An unexpected error occurred. Please try refreshing the page or go back to the homepage.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button
                                onClick={() => {
                                    this.handleReset();
                                    window.location.reload();
                                }}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border bg-surface text-primary font-medium hover:border-accent-primary/30 transition-all"
                            >
                                <RefreshCw className="w-4 h-4" />
                                Refresh Page
                            </button>
                            <a
                                href="/"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent-primary to-purple text-white font-medium hover:opacity-90 transition-all"
                            >
                                <Home className="w-4 h-4" />
                                Back to Home
                            </a>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
