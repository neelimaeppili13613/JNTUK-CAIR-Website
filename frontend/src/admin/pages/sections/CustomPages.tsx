import { useState, useEffect } from "react";
import { Pencil, Trash2, Plus, ArrowLeft, Loader2, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";
import type { OutputData } from "@editorjs/editorjs";
import { getPages, createPage, updatePage, deletePage, type Page } from "../../services/page.api";
import BlockEditor from "../../components/BlockEditor";

type View = "list" | "editor";

export default function CustomPages() {
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<View>("list");
  const [editingPage, setEditingPage] = useState<Page | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("draft");
  const [editorData, setEditorData] = useState<OutputData>({ blocks: [] });

  const fetchPages = async () => {
    try {
      const response = await getPages();
      setPages(response.data);
    } catch (error) {
      toast.error("Failed to fetch pages");
      console.error("Error fetching pages:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const openEditor = (page?: Page) => {
    if (page) {
      setEditingPage(page);
      setTitle(page.title);
      setSlug(page.slug);
      setStatus(page.status);
      // Parse content - could be Editor.js JSON or legacy HTML string
      try {
        const parsed = typeof page.content === "string" ? JSON.parse(page.content) : page.content;
        if (parsed && parsed.blocks) {
          setEditorData(parsed);
        } else {
          // Legacy HTML content - wrap in a paragraph block
          setEditorData({
            blocks: page.content
              ? [{ type: "paragraph", data: { text: page.content } }]
              : [],
          });
        }
      } catch {
        // Not JSON - treat as legacy HTML
        setEditorData({
          blocks: page.content
            ? [{ type: "paragraph", data: { text: page.content } }]
            : [],
        });
      }
    } else {
      setEditingPage(null);
      setTitle("");
      setSlug("");
      setStatus("draft");
      setEditorData({ blocks: [] });
    }
    setView("editor");
  };

  const closeEditor = () => {
    setView("list");
    setEditingPage(null);
    setTitle("");
    setSlug("");
    setStatus("draft");
    setEditorData({ blocks: [] });
  };

  const handleSave = async () => {
    if (!title.trim() || !slug.trim()) {
      toast.error("Title and slug are required");
      return;
    }

    setSubmitting(true);
    try {
      const contentJson = JSON.stringify(editorData);

      if (editingPage) {
        await updatePage(editingPage.id, {
          title,
          slug,
          content: contentJson,
          status,
        });
        toast.success("Page updated successfully");
      } else {
        await createPage({
          title,
          slug,
          content: contentJson,
          status,
        });
        toast.success("Page created successfully");
      }
      fetchPages();
      closeEditor();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to save page");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this page?")) return;
    try {
      await deletePage(id);
      toast.success("Page deleted successfully");
      fetchPages();
    } catch (error) {
      toast.error("Failed to delete page");
    }
  };

  const autoSlug = (value: string) => {
    setTitle(value);
    if (!editingPage) {
      setSlug(
        value
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-")
      );
    }
  };

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  // ─── LIST VIEW ───
  if (view === "list") {
    if (loading) {
      return (
        <div className="flex items-center justify-center min-h-[40vh]">
          <Loader2 className="w-8 h-8 animate-spin text-navy" />
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="flex justify-end">
          <button
            onClick={() => openEditor()}
            className="flex items-center gap-2 bg-navy text-white px-4 py-2 rounded-lg hover:bg-navy-light transition"
          >
            <Plus size={18} /> Create Page
          </button>
        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Title</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Slug</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Status</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Last Updated</th>
                <th className="px-4 py-3 text-sm font-medium text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((page) => (
                <tr key={page.id} className="border-b hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-navy">{page.title}</td>
                  <td className="px-4 py-3 text-slate-600">
                    <span className="font-mono text-sm">/{page.slug}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        page.status === "published"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {page.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 text-sm">{formatDate(page.updated_at)}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button
                        onClick={() => openEditor(page)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Pencil size={18} />
                      </button>
                      {page.status === "published" && (
                        <a
                          href={`/${page.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-slate-600"
                          title="View page"
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                      <button
                        onClick={() => handleDelete(page.id)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {pages.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    No custom pages found. Create your first page.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // ─── EDITOR VIEW ───
  return (
    <div className="space-y-6">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={closeEditor}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
        >
          <ArrowLeft size={18} />
          <span className="text-sm">Back to pages</span>
        </button>

        <div className="flex items-center gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as "draft" | "published")}
            className="px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-navy focus:outline-none"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>

          <button
            onClick={handleSave}
            disabled={submitting}
            className="flex items-center gap-2 bg-navy text-white px-5 py-2 rounded-lg hover:bg-navy-light disabled:opacity-50 transition text-sm"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {editingPage ? "Update Page" : "Publish Page"}
          </button>
        </div>
      </div>

      {/* Page meta */}
      <div className="bg-white rounded-xl shadow p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Page Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => autoSlug(e.target.value)}
            placeholder="Enter page title"
            className="w-full px-4 py-3 border rounded-lg text-lg font-medium focus:ring-2 focus:ring-navy focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            URL Slug
            {slug && (
              <span className="text-slate-400 font-normal ml-2">
                Preview: /{slug}
              </span>
            )}
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="page-url-slug"
            className="w-full px-4 py-2 border rounded-lg font-mono text-sm focus:ring-2 focus:ring-navy focus:outline-none"
          />
        </div>
      </div>

      {/* Editor.js */}
      <div className="bg-white rounded-xl shadow p-6">
        <label className="block text-sm font-medium text-slate-700 mb-3">Page Content</label>
        <BlockEditor
          data={editorData}
          onChange={(data) => setEditorData(data)}
        />
      </div>
    </div>
  );
}
