import ErrorBoundary from "@/shared/components/ErrorBoundary";
import { BrowserRouter } from "react-router-dom";

import { Router } from "./routes";
import { CartProvider } from "@/shared/providers/cartContext/CartContext";

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <CartProvider>
          <Router />
        </CartProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
