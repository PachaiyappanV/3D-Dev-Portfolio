import { Component } from 'react';

/**
 * Keeps the page usable if a Three.js asset/model fails to load.
 */
export default class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'Failed to render 3D scene',
    };
  }

  componentDidCatch(error) {
    console.error('[CanvasErrorBoundary]', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center px-6">
          <div className="text-center text-white/80 max-w-md">
            <p className="text-lg font-medium mb-2">3D preview unavailable</p>
            <p className="text-sm text-white/60">{this.state.message}</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
