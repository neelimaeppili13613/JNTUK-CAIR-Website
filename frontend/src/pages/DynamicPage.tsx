import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { getPageBySlug } from "@/api/public";
import EditorRenderer from "@/components/EditorRenderer";

export default function DynamicPage() {
  const { slug } = useParams<{ slug: string }>();
  const [page, setPage] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;

    const fetchPage = async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const res = await getPageBySlug(slug);
        setPage(res.data);
      } catch (error: any) {
        if (error.response?.status === 404) {
          setNotFound(true);
        } else {
          console.error("Failed to load page:", error);
          setNotFound(true);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPage();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-[#d4a853]" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-6xl font-display font-bold text-[#0f172a] mb-4">404</h1>
        <p className="text-lg text-slate-600 mb-6">Page not found</p>
        <a
          href="/"
          className="px-6 py-2 bg-[#0f172a] text-white rounded-lg hover:bg-[#1e293b] transition"
        >
          Back to Home
        </a>
      </div>
    );
  }

  // Parse content - supports both Editor.js JSON and legacy HTML
  const renderContent = () => {
    if (!page?.content) return null;

    try {
      const parsed = typeof page.content === "string" ? JSON.parse(page.content) : page.content;
      if (parsed && parsed.blocks) {
        return <EditorRenderer data={parsed} />;
      }
    } catch {
      // Not JSON - render as legacy HTML
    }

    // Fallback: render as raw HTML
    return (
      <div
        className="prose prose-lg max-w-none prose-headings:text-[#0f172a] prose-a:text-[#d4a853]"
        dangerouslySetInnerHTML={{ __html: page.content }}
      />
    );
  };

  return (
    <section className="py-16 bg-[#faf9f6]">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-display font-bold text-[#0f172a] mb-8">
          {page.title}
        </h1>
        {renderContent()}
      </div>
    </section>
  );
}
