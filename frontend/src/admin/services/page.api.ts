import api from "@/api/axios";

export interface Page {
  id: number;
  menu_id: number | null;
  title: string;
  slug: string;
  content: string;
  status: "draft" | "published";
  created_at: string;
  updated_at: string;
}

export const getPages = () => api.get<Page[]>("/pages");

export const getPageById = (id: number) => api.get<Page>(`/pages/${id}`);

export const createPage = (data: {
  title: string;
  slug: string;
  content?: string;
  status?: string;
  menu_id?: number;
}) => api.post<Page>("/pages", data);

export const updatePage = (
  id: number,
  data: {
    title: string;
    slug: string;
    content?: string;
    status?: string;
    menu_id?: number;
  }
) => api.put<Page>(`/pages/${id}`, data);

export const deletePage = (id: number) => api.delete(`/pages/${id}`);
