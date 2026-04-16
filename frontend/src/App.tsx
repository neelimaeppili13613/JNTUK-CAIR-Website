import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AdminRoutes from "./admin/routes/AdminRoutes";
import FAQPage from "./pages/FAQPage";
import GalleryPage from "./pages/GalleryPage";
import MOUPage from "./pages/MOUPage";
import FeesPage from "./pages/FeesPage";
import ContactPage from "./pages/ContactPage";
import NotificationsPage from "./pages/NotificationsPage";
import AdministrationPage from "./pages/AdministrationPage";
import DynamicPage from "./pages/DynamicPage";

export default function App() {
  return (
    <Router>
      <Routes>

        {/* =========================
            PUBLIC WEBSITE ROUTES
        ========================== */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={null} />
          <Route path="faqs" element={<FAQPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="mous" element={<MOUPage />} />
          <Route path="fees" element={<FeesPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="administration" element={<AdministrationPage />} />
          <Route path=":slug" element={<DynamicPage />} />
        </Route>

        {/* =========================
            ADMIN PANEL ROUTES
        ========================== */}
        <Route path="/admin/*" element={<AdminRoutes />} />

      </Routes>
    </Router>
  );
}