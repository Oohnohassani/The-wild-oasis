import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { ErrorBoundary } from "react-error-boundary";
import ErrorFallback from "./ui/ErrorFallback.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* 

    Note: We wrap the entire App with the ErrorBoundary component to catch errors anywhere in the component tree.
    
    Note: We pass the fallback component as a component reference i.e: ErrorFallback, NOT as an element i.e: <ErrorFallback />
    
    - ErrorFallback (without angle brackets) is a reference to the component function itself.

    You're telling ErrorBoundary:

    "Here is the component you should render when an error occurs."

    */}

    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => window.location.replace("/")}
    >
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);
