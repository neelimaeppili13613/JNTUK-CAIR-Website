import { useState, useEffect } from "react";
import { Pencil, Loader2, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { getAllSections, type PageSection } from "../../services/pageSection.api";
import SectionEditorModal from "./SectionEditorModal";

const groupLabels: Record<string, string> = {
  home: "Home Page",
  global: "Global (Header/Footer)",
  contact: "Contact Page",
};

export default function WebsiteSections() {
  const [sections, setSections] = useState<PageSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingSection, setEditingSection] = useState<PageSection | null>(null);

  const fetchSections = async () => {
    try {
      const response = await getAllSections();
      setSections(response.data);
    } catch (error) {
      toast.error("Failed to fetch sections");
      console.error("Error fetching sections:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSections();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Group sections by page_group
  const grouped = sections.reduce<Record<string, PageSection[]>>((acc, s) => {
    if (!acc[s.page_group]) acc[s.page_group] = [];
    acc[s.page_group].push(s);
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <Loader2 className="w-8 h-8 animate-spin text-navy" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {Object.entries(grouped).map(([group, items]) => (
        <div key={group}>
          <h3 className="text-lg font-semibold text-navy mb-3">
            {groupLabels[group] || group}
          </h3>
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-sm font-medium text-slate-600">Section</th>
                  <th className="px-4 py-3 text-sm font-medium text-slate-600">Key</th>
                  <th className="px-4 py-3 text-sm font-medium text-slate-600">Status</th>
                  <th className="px-4 py-3 text-sm font-medium text-slate-600">Last Updated</th>
                  <th className="px-4 py-3 text-sm font-medium text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((section) => (
                  <tr key={section.id} className="border-b hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-navy">{section.title}</td>
                    <td className="px-4 py-3 text-slate-500 font-mono text-sm">{section.section_key}</td>
                    <td className="px-4 py-3">
                      {section.is_active ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700">
                          <Eye size={12} /> Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-500">
                          <EyeOff size={12} /> Hidden
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-600 text-sm">{formatDate(section.updated_at)}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setEditingSection(section)}
                        className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-sm"
                      >
                        <Pencil size={16} /> Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {editingSection && (
        <SectionEditorModal
          section={editingSection}
          onClose={() => setEditingSection(null)}
          onSaved={() => {
            setEditingSection(null);
            fetchSections();
          }}
        />
      )}
    </div>
  );
}
