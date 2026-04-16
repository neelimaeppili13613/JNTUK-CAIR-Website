import { useState, useEffect } from "react";
import { HelpCircle, ChevronDown, Loader2 } from "lucide-react";
import { getFaqs, type FAQ } from "@/api/public";

export default function FAQPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const response = await getFaqs();
        setFaqs(response.data);
      } catch (error) {
        console.error("Error fetching FAQs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFaqs();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-[#faf9f6]">
        <div className="max-w-4xl mx-auto px-6 flex items-center justify-center min-h-[400px]">
          <Loader2 className="w-8 h-8 animate-spin text-[#0f172a]" />
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-[#faf9f6]">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-6 mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4a853]/10 text-[#d4a853] text-sm font-medium mb-6">
          <HelpCircle className="w-4 h-4" />
          Got Questions?
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-[#0f172a] mb-4">
          Frequently Asked <span className="text-[#d4a853]">Questions</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Find answers to common questions about admissions, programs, and more.
        </p>
      </div>

      {/* FAQ List */}
      <div className="max-w-4xl mx-auto px-6">
        {faqs.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
            <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">No FAQs available at the moment.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all hover:border-[#d4a853]/30 hover:shadow-lg hover:shadow-[#d4a853]/5"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-[#0f172a] pr-8">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#d4a853] shrink-0 transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
