import { AuthRouter } from "./auth";
import { ProtectedRouter } from "./protected";

export const Router = () => {
  const isAuthenticated = true; 

  if (isAuthenticated) {
    return <ProtectedRouter />;
  }

  return <AuthRouter />;
};
