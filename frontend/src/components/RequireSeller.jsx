import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * حارس مسارات لوحة البائع — يسمح فقط للبائع/الحرفي المسجّل دخوله
 */
export default function RequireSeller({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "seller" && user.role !== "provider") return <Navigate to="/shop" replace />;
  return children;
}
