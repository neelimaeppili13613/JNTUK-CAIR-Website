import { Navigate, Outlet } from "react-router-dom";

interface RoleRouteProps {
  allowedRoles: string[];
}

export default function RoleRoute({ allowedRoles }: RoleRouteProps) {
  const adminStr = localStorage.getItem("admin");

  if (!adminStr) {
    return <Navigate to="/admin/login" replace />;
  }

  try {
    const admin = JSON.parse(adminStr);

    if (!allowedRoles.includes(admin.role)) {
      // User doesn't have required role - redirect to dashboard
      return <Navigate to="/admin" replace />;
    }

    return <Outlet />;
  } catch {
    // Invalid admin data
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    return <Navigate to="/admin/login" replace />;
  }
}
