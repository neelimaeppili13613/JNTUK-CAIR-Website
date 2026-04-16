import express from "express";
import cors from "cors";
import path from "path";

import authRoutes from "./routes/auth.routes";
import menuRoutes from "./routes/menu.routes";
import pageRoutes from "./routes/page.routes";
import faqRoutes from "./routes/faq.routes";
import feeRoutes from "./routes/fee.routes";
import imageRoutes from "./routes/images.routes";
import mouRoutes from "./routes/mou.routes";
import notificationRoutes from "./routes/notification.routes";
import adminRoutes from "./routes/admin.routes";
import pageSectionRoutes from "./routes/pageSection.routes";

const app = express();

app.use(cors());
app.use(express.json());

/* ✅ Serve uploaded files */
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

/* ✅ Routes */
app.use("/api/auth", authRoutes);
app.use("/api/menus", menuRoutes);
app.use("/api/pages", pageRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/fees", feeRoutes);
app.use("/api/images", imageRoutes);
app.use("/api/mous", mouRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/admins", adminRoutes);
app.use("/api/page-sections", pageSectionRoutes);

export default app;