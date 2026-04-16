import api from "@/api/axios";

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export const getFaqs = () => api.get<FAQ[]>("/faqs");

export const getFaqById = (id: number) => api.get<FAQ>(`/faqs/${id}`);

export const createFaq = (data: { question: string; answer: string }) =>
  api.post<FAQ>("/faqs", data);

export const updateFaq = (
  id: number,
  data: { question: string; answer: string }
) => api.put<FAQ>(`/faqs/${id}`, data);

export const deleteFaq = (id: number) => api.delete(`/faqs/${id}`);
