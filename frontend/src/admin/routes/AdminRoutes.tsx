import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import GuardRoute from "../guards/GuardRoute";
import Images from "../pages/Images";
import MOU from "../pages/MOU";
import Login from "../pages/Login";
import FAQ from "../pages/FAQ";
import Fees from "../pages/Fees";
import Dashboard from "../pages/Dashboard";
import Notifications from "../pages/Notifications";
import Menus from "../pages/Menus";
import Pages from "../pages/Pages";
import Admins from "../pages/Admin";
import HelpSupport from "../pages/HelpSupport";

export default function AdminRoutes() {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route path="login" element={<Login />} />

      {/* Protected Admin Routes */}
      <Route element={<GuardRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="menus" element={<Menus />} />
          <Route path="pages" element={<Pages />} />
          <Route path="images" element={<Images />} />
          <Route path="fees" element={<Fees />} />
          <Route path="mou" element={<MOU />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="admins" element={<Admins />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="help-support" element={<HelpSupport />} />
          <Route path="settings" element={<PlaceholderPage title="Settings" />} />
        </Route>
      </Route>

      {/* Redirect unknown routes to dashboard */}
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}

// Placeholder component for other pages
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <h1 className="text-3xl font-display text-navy mb-4">{title}</h1>
        <p className="text-slate-500">This page is under construction.</p>
      </div>
    </div>
  );
}
