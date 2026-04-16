import { useState, useEffect } from "react";
import { Upload, Pencil, Trash2, Eye, X, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { getMous, createMou, updateMou, deleteMou, type MOU } from "../services/mou.api";

export default function MOUPage() {
  const [mous, setMous] = useState<MOU[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [editingMou, setEditingMou] = useState<MOU | null>(null);
  const [selectedMou, setSelectedMou] = useState<MOU | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    org_name: "",
    signed_date: "",
    mou_type: "",
    description: "",
  });

  const fetchMous = async () => {
    try {
      const response = await getMous();
      setMous(response.data);
    } catch (error) {
      toast.error("Failed to fetch MOUs");
      console.error("Error fetching MOUs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMous();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingMou) {
        await updateMou(editingMou.id, formData);
        toast.success("MOU updated successfully");
      } else {
        await createMou(formData);
        toast.success("MOU created successfully");
      }
      fetchMous();
      closeModal();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to save MOU");
      console.error("Error saving MOU:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this MOU?")) return;
    try {
      await deleteMou(id);
      toast.success("MOU deleted successfully");
      fetchMous();
    } catch (error) {
      toast.error("Failed to delete MOU");
      console.error("Error deleting MOU:", error);
    }
  };

  const openModal = (mou?: MOU) => {
    if (mou) {
      setEditingMou(mou);
      setFormData({
        org_name: mou.org_name,
        signed_date: mou.signed_date ? mou.signed_date.split("T")[0] : "",
        mou_type: mou.mou_type || "",
        description: mou.description || "",
      });
    } else {
      setEditingMou(null);
      setFormData({ org_name: "", signed_date: "", mou_type: "", description: "" });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingMou(null);
    setFormData({ org_name: "", signed_date: "", mou_type: "", description: "" });
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-navy" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display text-navy">MoU Management</h1>
        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-navy text-white hover:bg-navy-light"
        >
          <Upload className="w-4 h-4" />
          Add MoU
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full border-collapse">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">S.No</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Organization</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Date of MoU</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Type of MoU</th>
              <th className="px-4 py-3 text-center text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mous.map((mou, index) => (
              <tr key={mou.id} className="border-t hover:bg-slate-50">
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3 font-medium text-navy">{mou.org_name}</td>
                <td className="px-4 py-3">{formatDate(mou.signed_date)}</td>
                <td className="px-4 py-3">{mou.mou_type || "N/A"}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => {
                        setSelectedMou(mou);
                        setIsViewModalOpen(true);
                      }}
                      className="text-emerald-600 hover:text-emerald-800"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => openModal(mou)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(mou.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {mous.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-slate-500">
                  No MoU records found. Add your first MoU.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-navy">
                {editingMou ? "Edit MoU" : "Add MoU"}
              </h2>
              <button onClick={closeModal} className="text-slate-500 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Organization Name
                </label>
                <input
                  type="text"
                  value={formData.org_name}
                  onChange={(e) => setFormData({ ...formData, org_name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Date of MoU
                </label>
                <input
                  type="date"
                  value={formData.signed_date}
                  onChange={(e) => setFormData({ ...formData, signed_date: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Type of MoU
                </label>
                <input
                  type="text"
                  value={formData.mou_type}
                  onChange={(e) => setFormData({ ...formData, mou_type: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
                  placeholder="e.g., Academic, Research"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border rounded-lg hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 bg-navy text-white rounded-lg hover:bg-navy-light disabled:opacity-50 flex items-center gap-2"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editingMou ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {isViewModalOpen && selectedMou && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-navy">MoU Details</h2>
              <button
                onClick={() => setIsViewModalOpen(false)}
                className="text-slate-500 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <span className="text-sm font-medium text-slate-500">Organization:</span>
                <p className="text-navy">{selectedMou.org_name}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-slate-500">Date of MoU:</span>
                <p>{formatDate(selectedMou.signed_date)}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-slate-500">Type:</span>
                <p>{selectedMou.mou_type || "N/A"}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-slate-500">Description:</span>
                <p>{selectedMou.description || "No description"}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
