import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import useLoginForm from "./hooks/useLoginForm";
import LoginFormCard from "./components/LoginFormCard";

/**
 * Halaman Login
 */
export default function LoginPage() {
  const { isAuthenticated, role } = useAuth();
  const loginForm = useLoginForm();

  if (isAuthenticated) {
    return (
      <Navigate to={role === "ADMIN" ? "/dashboard" : "/scanner"} replace />
    );
  }

  return <LoginFormCard {...loginForm} />;
}
