import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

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
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught system error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-6 text-center">
          <div className="glass p-12 rounded-[2rem] border border-neon-purple/20 max-w-lg">
            <AlertCircle className="w-16 h-16 text-neon-purple mx-auto mb-6" />
            <h1 className="text-3xl font-display font-bold mb-4 tracking-tighter">System Kernel Panic</h1>
            <p className="text-white/60 mb-8 font-mono text-sm leading-relaxed">
              An unexpected error occurred during execution. The interface has been safely isolated.
            </p>
            <div className="bg-black/40 rounded-xl p-4 mb-8 text-left border border-white/5 overflow-hidden">
               <code className="text-xs text-neon-blue font-mono break-all">
                 {this.state.error?.message || 'Unknown Runtime Error'}
               </code>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="group flex items-center gap-3 mx-auto px-8 py-4 rounded-full bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-neon-blue transition-all duration-300"
            >
              <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              Reboot Interface
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
