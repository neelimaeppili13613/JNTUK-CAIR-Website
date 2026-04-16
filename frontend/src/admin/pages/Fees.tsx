import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, X, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import {
  getFees,
  createFee,
  updateFee,
  deleteFee,
  type Fee,
} from "../services/fee.api";

export default function Fees() {
  const [fees, setFees] = useState<Fee[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFee, setEditingFee] = useState<Fee | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    section_id: 1,
    row_order: 1,
    col1: "",
    col2: "",
    col3: "",
    col4: "",
    col5: "",
  });

  const fetchFees = async () => {
    try {
      const response = await getFees();
      setFees(response.data);
    } catch (error) {
      toast.error("Failed to fetch fees");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFees();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (editingFee) {
        await updateFee(editingFee.id, formData);
        toast.success("Row updated successfully");
      } else {
        await createFee(formData);
        toast.success("Row created successfully");
      }

      fetchFees();
      closeModal();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to save row");
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this row?")) return;

    try {
      await deleteFee(id);
      toast.success("Row deleted");
      fetchFees();
    } catch (error) {
      toast.error("Delete failed");
      console.error(error);
    }
  };

  const openModal = (fee?: Fee) => {
    if (fee) {
      setEditingFee(fee);
      setFormData({
        section_id: fee.section_id,
        row_order: fee.row_order,
        col1: fee.col1,
        col2: fee.col2,
        col3: fee.col3,
        col4: fee.col4,
        col5: fee.col5,
      });
    } else {
      setEditingFee(null);
      setFormData({
        section_id: 1,
        row_order: 1,
        col1: "",
        col2: "",
        col3: "",
        col4: "",
        col5: "",
      });
    }

    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingFee(null);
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
        <h1 className="text-2xl font-display text-navy">
          Fee Table Rows
        </h1>

        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-navy text-white hover:bg-navy-light transition"
        >
          <Plus className="w-4 h-4" />
          Add Row
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full border-collapse">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-3 py-3 text-left text-sm">Section</th>
              <th className="px-3 py-3 text-left text-sm">Order</th>
              <th className="px-3 py-3 text-left text-sm">Col1</th>
              <th className="px-3 py-3 text-left text-sm">Col2</th>
              <th className="px-3 py-3 text-left text-sm">Col3</th>
              <th className="px-3 py-3 text-left text-sm">Col4</th>
              <th className="px-3 py-3 text-left text-sm">Col5</th>
              <th className="px-3 py-3 text-center text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((fee) => (
              <tr key={fee.id} className="border-t hover:bg-slate-50">
                <td className="px-3 py-2">{fee.section_id}</td>
                <td className="px-3 py-2">{fee.row_order}</td>
                <td className="px-3 py-2">{fee.col1}</td>
                <td className="px-3 py-2">{fee.col2}</td>
                <td className="px-3 py-2">{fee.col3}</td>
                <td className="px-3 py-2">{fee.col4}</td>
                <td className="px-3 py-2">{fee.col5}</td>
                <td className="px-3 py-2">
                  <div className="flex gap-2 justify-center">
                    <button
                      onClick={() => openModal(fee)}
                      className="text-blue-600"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(fee.id)}
                      className="text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {fees.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center py-6 text-slate-500">
                  No rows added yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-full max-w-3xl">
            <div className="flex justify-between mb-4">
              <h2 className="text-xl font-semibold">
                {editingFee ? "Edit Row" : "Add Row"}
              </h2>
              <button onClick={closeModal}>
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Section ID"
                value={formData.section_id}
                onChange={(e) =>
                  setFormData({ ...formData, section_id: Number(e.target.value) })
                }
                className="border p-2 rounded"
                required
              />

              <input
                type="number"
                placeholder="Row Order"
                value={formData.row_order}
                onChange={(e) =>
                  setFormData({ ...formData, row_order: Number(e.target.value) })
                }
                className="border p-2 rounded"
                required
              />

              {["col1", "col2", "col3", "col4", "col5"].map((col) => (
                <input
                  key={col}
                  type="text"
                  placeholder={col}
                  value={(formData as any)[col]}
                  onChange={(e) =>
                    setFormData({ ...formData, [col]: e.target.value })
                  }
                  className="border p-2 rounded"
                  required
                />
              ))}

              <div className="col-span-2 flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 bg-navy text-white rounded flex items-center gap-2"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editingFee ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}