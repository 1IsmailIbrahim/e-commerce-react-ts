import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSession } from "@/lib/session";

interface Props {
  allow: "guest" | "user" | "admin";
  children: ReactNode;
}

const ProtectedRoute = ({ allow, children }: Props) => {
  const { isLoggedIn, isAdmin } = useSession();
  const location = useLocation();

  if (allow === "guest" && isLoggedIn) return <Navigate to={isAdmin ? "/dashboard" : "/"} replace />;
  if (allow !== "guest" && !isLoggedIn) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  if (allow === "admin" && !isAdmin) return <Navigate to="/" replace />;
  return <>{children}</>;
};

export default ProtectedRoute;
