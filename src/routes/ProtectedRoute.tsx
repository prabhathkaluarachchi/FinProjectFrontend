import { type JSX } from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

interface Props {
  children: JSX.Element;
  role?: "admin" | "user";
}

export default function ProtectedRoute({ children, role }: Props) {
  const { user } = useAuth(); // Changed from useContext

  if (!user) return <Navigate to="/login" />;

  if (role && user.role !== role) {
    return <Navigate to="/" />;
  }

  return children;
}