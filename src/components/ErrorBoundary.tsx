import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Unknown crash' };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('App crashed:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" style={{ padding: '1rem', border: '1px solid red' }}>
          <h3>Oops, something broke!</h3>
          <p>{this.state.message}</p>
          <button type="button" onClick={() => this.setState({ hasError: false, message: '' })}>
            Reset
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
