import api from "@/api/axios";

export interface Fee {
  id: number;
  section_id: number;
  row_order: number;
  col1: string;
  col2: string;
  col3: string;
  col4: string;
  col5: string;
}

/* ======================
   ADMIN APIs
====================== */

// GET all fee rows
export const getFees = () =>
  api.get<Fee[]>("/fees");

// GET single row
export const getFeeById = (id: number) =>
  api.get<Fee>(`/fees/${id}`);

// CREATE row
export const createFee = (data: {
  section_id: number;
  row_order: number;
  col1: string;
  col2: string;
  col3: string;
  col4: string;
  col5: string;
}) =>
  api.post<Fee>("/fees", data);

// UPDATE row
export const updateFee = (
  id: number,
  data: {
    section_id: number;
    row_order: number;
    col1: string;
    col2: string;
    col3: string;
    col4: string;
    col5: string;
  }
) =>
  api.put<Fee>(`/fees/${id}`, data);

// DELETE row
export const deleteFee = (id: number) =>
  api.delete(`/fees/${id}`);


/* ======================
   PUBLIC API
====================== */

export interface FeeSection {
  id: number;
  title: string;
  description?: string;
}

export interface PublicFeesResponse {
  sections: FeeSection[];
  rows: Fee[];
}

export const getPublicFees = () =>
  api.get<PublicFeesResponse>("/fees/public");