import api from "@/api/axios";



 

export const getMenus = () => api.get("/menus");

export const createMenu = (data: {
  name: string;
  slug: string;
  position: number;
  is_active: boolean;
}) => api.post("/menus", data);

export const updateMenu = (
  id: number,
  data: {
    name: string;
    slug: string;
    position: number;
    is_active: boolean;
  }
) => api.put(`/menus/${id}`, data);

export const deleteMenu = (id: number) =>
  api.delete(`/menus/${id}`);
