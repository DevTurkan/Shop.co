import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    console.error("Xəta aşkarlandı:", error);
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Xəta tutuldu:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full max-w-[600px] mx-auto my-12 p-8 md:p-12 border border-gray-200 rounded-[20px] bg-white text-center select-none">
          <div className="w-16 h-16 bg-[#F0F0F0] rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl font-bold text-black">!</span>
          </div>

          <h2 className="font-extrabold text-2xl md:text-3xl tracking-tight text-black uppercase">
            Something went wrong
          </h2>

          <p className="text-gray-500 text-sm md:text-base mt-3 font-normal leading-relaxed">
            We couldn't load this part of the page. This might be due to a
            temporary connection issue.
          </p>

          <button
            onClick={this.handleReset}
            className="mt-8 inline-block w-full sm:w-auto bg-black text-white rounded-full px-8 py-3.5 font-medium text-sm md:text-base hover:bg-gray-900 transition-all cursor-pointer active:scale-95"
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
