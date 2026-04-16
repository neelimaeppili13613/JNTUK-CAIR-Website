import api from "@/api/axios";

export interface MOU {
  id: number;
  org_name: string;
  signed_date: string | null;
  mou_type: string | null;
  description: string | null;
}

export const getMous = () => api.get<MOU[]>("/mous");

export const getMouById = (id: number) => api.get<MOU>(`/mous/${id}`);

export const createMou = (data: {
  org_name: string;
  signed_date?: string;
  mou_type?: string;
  description?: string;
}) => api.post<MOU>("/mous", data);

export const updateMou = (
  id: number,
  data: {
    org_name: string;
    signed_date?: string;
    mou_type?: string;
    description?: string;
  }
) => api.put<MOU>(`/mous/${id}`, data);

export const deleteMou = (id: number) => api.delete(`/mous/${id}`);
