import axios from "axios";

const api = axios.create({
  baseURL: "https://jntuk-cair-website.onrender.com/api",
});

// Types
export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface Image {
  id: number;
  url: string;
  caption?: string;
  category?: string;   // ✅ ADD THIS (designation)
  section?: string;
  created_at?: string;
}

export interface MOU {
  id: number;
  org_name: string;
  signed_date: string | null;
  mou_type: string | null;
  description: string | null;
}

export interface Fee {
  id: number;
  course: string;
  fees: string;
}

export interface Notification {
  id: number;
  title: string;
  link: string | null;
  category: string | null;
  starts_at: string | null;
  ends_at: string | null;
  is_scrolling: boolean;
  is_active: boolean;
  created_at: string;
}

export interface Page {
  id: number;
  menu_id: number | null;
  title: string;
  slug: string;
  content: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Menu {
  id: number;
  name: string;
  slug: string;
  position: number;
  is_active: boolean;
}

/* =========================
   DOWNLOADS (for ticker)
========================= */

export interface Download {
  id: number;
  title: string;
  file_url: string;   // must match backend response
  is_active: boolean;
}



export interface PageSection {
  id: number;
  page_group: string;
  section_key: string;
  title: string;
  content: Record<string, any>;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// API calls
export const getDownloads = () => api.get<Download[]>("/downloads");
export const getFaqs = () => api.get<FAQ[]>("/faqs");
export const getImages = (section?: string) =>
  api.get<Image[]>("/images", {
    params: section ? { section } : {},
  });
export const getMous = () => api.get<MOU[]>("/mous");
export const getFees = () => api.get<Fee[]>("/fees");
export const getNotifications = () => api.get<Notification[]>("/notifications");
export const getPages = () => api.get<Page[]>("/pages");
export const getPageBySlug = (slug: string) => api.get<Page>(`/pages/slug/${slug}`);
export const getMenus = () => api.get<Menu[]>("/menus");

// Page sections
export const getSection = (key: string) =>
  api.get<PageSection>(`/page-sections/key/${key}`);
export const getSectionsByGroup = (group: string) =>
  api.get<PageSection[]>(`/page-sections/group/${group}`);
