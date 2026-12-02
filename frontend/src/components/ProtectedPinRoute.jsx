import { Navigate, Outlet } from "react-router-dom";

function ProtectedPinRoute({ children }) {
  const isUnlocked = sessionStorage.getItem("site_unlocked") === "true";

  if (!isUnlocked) {
    return <Navigate to="/" replace />;
  }

  return children ? children : <Outlet />;
}

export default ProtectedPinRoute;