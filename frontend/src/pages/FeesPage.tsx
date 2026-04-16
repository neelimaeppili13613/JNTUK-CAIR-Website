import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { getPublicFees } from "../admin/services/fee.api";

interface FeeSection {
  id: number;
  title: string;
  description?: string;
}

interface FeeRow {
  id: number;
  section_id: number;
  row_order: number;
  col1: string;
  col2: string;
  col3: string;
  col4: string;
  col5: string;
}

export default function FeesPage() {
  const [sections, setSections] = useState<FeeSection[]>([]);
  const [rows, setRows] = useState<FeeRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFees = async () => {
      try {
        const response = await getPublicFees();
        setSections(response.data.sections);
        setRows(response.data.rows);
      } catch (error) {
        console.error("Error fetching fees:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFees();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (sections.length === 0) {
    return (
      <div className="py-20 text-center text-slate-500">
        No fee information available at the moment.
      </div>
    );
  }

  return (
    <section className="py-20 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        {sections.map((section) => {
          const sectionRows = rows
            .filter((row) => row.section_id === section.id)
            .sort((a, b) => a.row_order - b.row_order);

          return (
            <div key={section.id}>
              <h2 className="text-3xl font-bold mb-2">
                {section.title}
              </h2>

              {section.description && (
                <p className="mb-6 text-slate-600">
                  {section.description}
                </p>
              )}

              <div className="overflow-x-auto bg-white rounded-xl border">
                <table className="w-full text-sm">
                  <tbody className="divide-y">
                    {sectionRows.map((row) => (
                      <tr key={row.id}>
                        <td className="px-6 py-4">{row.col1}</td>
                        <td className="px-6 py-4">{row.col2}</td>
                        <td className="px-6 py-4">{row.col3}</td>
                        <td className="px-6 py-4">{row.col4}</td>
                        <td className="px-6 py-4">{row.col5}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}