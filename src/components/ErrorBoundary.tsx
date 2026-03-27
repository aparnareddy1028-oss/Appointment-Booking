import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

interface Props {
    children?: ReactNode;
}

interface State {
    hasError: boolean;
    error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false
    };

    public static getDerivedStateFromError(error: Error): State {
        // Update state so the next render will show the fallback UI.
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught error:', error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-4">
                    <div className="card max-w-md w-full text-center space-y-6 animate-fade-in-up">
                        <div className="mx-auto w-16 h-16 bg-red-100 text-red-600 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                            <AlertTriangle className="w-8 h-8" />
                        </div>

                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Something went wrong</h1>

                        <p className="text-slate-600 dark:text-slate-400 text-sm bg-slate-100 dark:bg-slate-800 p-4 rounded-xl text-left font-mono overflow-auto max-h-32">
                            {this.state.error?.message || "An unexpected error occurred rendering this component."}
                        </p>

                        <button
                            className="btn btn-primary w-full group"
                            onClick={() => window.location.reload()}
                        >
                            <RefreshCcw className="w-4 h-4 mr-2 group-hover:-rotate-90 transition-transform duration-300" />
                            Reload Page
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
