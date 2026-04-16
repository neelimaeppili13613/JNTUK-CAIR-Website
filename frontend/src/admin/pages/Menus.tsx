import { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import toast from "react-hot-toast";
import {
  getMenus,
  createMenu,
  deleteMenu,
  updateMenu,
} from "../services/menu.api";

/* ---------- Types ---------- */
interface Menu {
  id: number;
  name: string;
  slug: string;
  position: number;
  is_active: boolean;
}

/* ---------- Component ---------- */
export default function Menus() {
  /* ---------- State ---------- */
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    position: 1,
    is_active: true,
  });

  /* ---------- Load Menus ---------- */
  const loadMenus = async () => {
    try {
      setLoading(true);
      const res = await getMenus();
      setMenus(res.data);
    } catch {
      toast.error("Failed to load menus");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMenus();
  }, []);

  /* ---------- Open Add Modal ---------- */
  const openAddModal = () => {
    setIsEditing(false);
    setEditingId(null);
    setFormData({
      name: "",
      slug: "",
      position: 1,
      is_active: true,
    });
    setShowModal(true);
  };

  /* ---------- Open Edit Modal ---------- */
  const handleEdit = (menu: Menu) => {
    setIsEditing(true);
    setEditingId(menu.id);

    setFormData({
      name: menu.name,
      slug: menu.slug,
      position: menu.position,
      is_active: menu.is_active,
    });

    setShowModal(true);
  };

  /* ---------- Submit (Create + Update) ---------- */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isEditing && editingId !== null) {
        await updateMenu(editingId, formData);
        toast.success("Menu updated successfully");
      } else {
        await createMenu(formData);
        toast.success("Menu created successfully");
      }

      setShowModal(false);
      loadMenus();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to save menu"
      );
    }
  };

  /* ---------- Delete ---------- */
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this menu?")) return;

    try {
      await deleteMenu(id);
      toast.success("Menu deleted successfully");
      loadMenus();
    } catch {
      toast.error("Failed to delete menu");
    }
  };

  /* ---------- UI ---------- */
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Menus</h1>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-[#d4a853] text-black px-4 py-2 rounded hover:opacity-90"
        >
          <Plus size={18} /> Add Menu
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b">
            <tr>
              <th className="p-3">Menu Name</th>
              <th className="p-3">Slug</th>
              <th className="p-3">Position</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="p-4 text-center">
                  Loading...
                </td>
              </tr>
            ) : menus.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-4 text-center">
                  No menus found
                </td>
              </tr>
            ) : (
              menus.map((menu) => (
                <tr key={menu.id} className="border-b">
                  <td className="p-3">{menu.name}</td>
                  <td className="p-3">{menu.slug}</td>
                  <td className="p-3">{menu.position}</td>
                  <td className="p-3">
                    {menu.is_active ? (
                      <span className="text-green-600">Active</span>
                    ) : (
                      <span className="text-red-600">Inactive</span>
                    )}
                  </td>
                  <td className="p-3 flex gap-3">
                    <button
                      onClick={() => handleEdit(menu)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => handleDelete(menu.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-[400px] rounded shadow-lg p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 hover:text-red-500"
            >
              <X size={20} />
            </button>

            <h2 className="text-lg font-semibold mb-4">
              {isEditing ? "Edit Menu" : "Add Menu"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Menu Name"
                className="w-full border p-2 rounded"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="Slug"
                className="w-full border p-2 rounded"
                value={formData.slug}
                onChange={(e) =>
                  setFormData({ ...formData, slug: e.target.value })
                }
                required
              />

              <input
                type="number"
                className="w-full border p-2 rounded"
                value={formData.position}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    position: Number(e.target.value),
                  })
                }
              />

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.is_active}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      is_active: e.target.checked,
                    })
                  }
                />
                Active
              </label>

              <button
                type="submit"
                className="w-full bg-[#d4a853] text-black py-2 rounded hover:opacity-90"
              >
                {isEditing ? "Update Menu" : "Save Menu"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}