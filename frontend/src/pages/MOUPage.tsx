import { useState, useEffect } from "react";
import { Handshake, Calendar, Building2, Loader2, FileText } from "lucide-react";
import { getMous, type MOU } from "@/api/public";

export default function MOUPage() {
  const [mous, setMous] = useState<MOU[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMous = async () => {
      try {
        const response = await getMous();
        setMous(response.data);
      } catch (error) {
        console.error("Error fetching MOUs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMous();
  }, []);

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <section className="py-20 bg-[#faf9f6]">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center min-h-[400px]">
          <Loader2 className="w-8 h-8 animate-spin text-[#0f172a]" />
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-[#faf9f6]">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4a853]/10 text-[#d4a853] text-sm font-medium mb-6">
          <Handshake className="w-4 h-4" />
          Our Partnerships
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-[#0f172a] mb-4">
          Memorandum of <span className="text-[#d4a853]">Understanding</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Building strong partnerships with leading institutions and organizations worldwide.
        </p>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center">
            <div className="w-14 h-14 rounded-xl bg-[#d4a853]/10 flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-7 h-7 text-[#d4a853]" />
            </div>
            <p className="text-3xl font-display font-bold text-[#0f172a] mb-1">
              {mous.length}
            </p>
            <p className="text-slate-500 text-sm">Total Partnerships</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center">
            <div className="w-14 h-14 rounded-xl bg-[#d4a853]/10 flex items-center justify-center mx-auto mb-4">
              <Handshake className="w-7 h-7 text-[#d4a853]" />
            </div>
            <p className="text-3xl font-display font-bold text-[#0f172a] mb-1">
              {mous.filter((m) => m.mou_type === "Academic").length}
            </p>
            <p className="text-slate-500 text-sm">Academic Collaborations</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center">
            <div className="w-14 h-14 rounded-xl bg-[#d4a853]/10 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-7 h-7 text-[#d4a853]" />
            </div>
            <p className="text-3xl font-display font-bold text-[#0f172a] mb-1">
              {mous.filter((m) => m.mou_type === "Research").length}
            </p>
            <p className="text-slate-500 text-sm">Research Partnerships</p>
          </div>
        </div>
      </div>

      {/* MOU List */}
      <div className="max-w-7xl mx-auto px-6">
        {mous.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
            <Handshake className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">No MOUs available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mous.map((mou) => (
              <div
                key={mou.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#d4a853]/30 hover:shadow-lg hover:shadow-[#d4a853]/5 transition-all group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0f172a] flex items-center justify-center shrink-0 group-hover:bg-[#d4a853] transition-colors">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-[#0f172a] text-lg mb-1 truncate">
                      {mou.org_name}
                    </h3>
                    {mou.mou_type && (
                      <span className="inline-block px-2 py-1 rounded-full bg-[#d4a853]/10 text-[#d4a853] text-xs font-medium">
                        {mou.mou_type}
                      </span>
                    )}
                  </div>
                </div>

                {mou.description && (
                  <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                    {mou.description}
                  </p>
                )}

                <div className="flex items-center gap-2 text-slate-500 text-sm pt-4 border-t border-slate-100">
                  <Calendar className="w-4 h-4" />
                  <span>Signed: {formatDate(mou.signed_date)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
