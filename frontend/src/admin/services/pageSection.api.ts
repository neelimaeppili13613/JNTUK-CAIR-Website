import api from "@/api/axios";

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

export const getAllSections = () =>
  api.get<PageSection[]>("/page-sections");

export const getSectionByKey = (key: string) =>
  api.get<PageSection>(`/page-sections/key/${key}`);

export const getSectionsByGroup = (group: string) =>
  api.get<PageSection[]>(`/page-sections/group/${group}`);

export const updateSection = (
  id: number,
  data: {
    title?: string;
    content?: Record<string, any>;
    is_active?: boolean;
    sort_order?: number;
  }
) => api.put<PageSection>(`/page-sections/${id}`, data);

export const createSection = (data: {
  page_group: string;
  section_key: string;
  title: string;
  content?: Record<string, any>;
  sort_order?: number;
  is_active?: boolean;
}) => api.post<PageSection>("/page-sections", data);
