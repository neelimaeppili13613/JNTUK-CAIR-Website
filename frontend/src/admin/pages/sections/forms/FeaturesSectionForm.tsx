import { useState } from "react";
import { Plus, Trash2, ChevronDown, ChevronRight } from "lucide-react";

interface Props {
  content: any;
  onChange: (c: any) => void;
}

export default function FeaturesSectionForm({ content, onChange }: Props) {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const update = (key: string, value: any) => onChange({ ...content, [key]: value });

  const updateCard = (index: number, key: string, value: string) => {
    const cards = [...(content.cards || [])];
    cards[index] = { ...cards[index], [key]: value };
    update("cards", cards);
  };

  const addCard = () => {
    const cards = [
      ...(content.cards || []),
      { title: "New Card", description: "", icon: "Globe", color: "from-blue-500/20 to-indigo-500/20", iconBg: "bg-blue-500", stats: "" },
    ];
    update("cards", cards);
    setExpandedCard(cards.length - 1);
  };

  const removeCard = (index: number) => {
    const cards = (content.cards || []).filter((_: any, i: number) => i !== index);
    update("cards", cards);
    setExpandedCard(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Badge Text</label>
        <input
          type="text"
          value={content.badge || ""}
          onChange={(e) => update("badge", e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Heading</label>
        <input
          type="text"
          value={content.heading || ""}
          onChange={(e) => update("heading", e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Subtitle</label>
        <textarea
          value={content.subtitle || ""}
          onChange={(e) => update("subtitle", e.target.value)}
          rows={2}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
        />
      </div>

      {/* Cards */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-slate-700">Feature Cards ({(content.cards || []).length})</label>
          <button onClick={addCard} className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1">
            <Plus size={14} /> Add Card
          </button>
        </div>
        <div className="space-y-2">
          {(content.cards || []).map((card: any, i: number) => (
            <div key={i} className="border rounded-lg overflow-hidden">
              {/* Card Header (collapsible) */}
              <div
                className="flex items-center justify-between px-3 py-2.5 bg-slate-50 cursor-pointer hover:bg-slate-100"
                onClick={() => setExpandedCard(expandedCard === i ? null : i)}
              >
                <div className="flex items-center gap-2">
                  {expandedCard === i ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  <span className="text-sm font-medium">{card.title || `Card ${i + 1}`}</span>
                  <span className="text-xs text-slate-400">{card.stats}</span>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); removeCard(i); }}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              {/* Card Body */}
              {expandedCard === i && (
                <div className="p-3 space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Title</label>
                      <input
                        type="text"
                        value={card.title}
                        onChange={(e) => updateCard(i, "title", e.target.value)}
                        className="w-full px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Stats Badge</label>
                      <input
                        type="text"
                        value={card.stats}
                        onChange={(e) => updateCard(i, "stats", e.target.value)}
                        className="w-full px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Description</label>
                    <textarea
                      value={card.description}
                      onChange={(e) => updateCard(i, "description", e.target.value)}
                      rows={2}
                      className="w-full px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Icon</label>
                      <input
                        type="text"
                        value={card.icon}
                        onChange={(e) => updateCard(i, "icon", e.target.value)}
                        className="w-full px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Icon Bg Class</label>
                      <input
                        type="text"
                        value={card.iconBg}
                        onChange={(e) => updateCard(i, "iconBg", e.target.value)}
                        className="w-full px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Gradient Color</label>
                      <input
                        type="text"
                        value={card.color}
                        onChange={(e) => updateCard(i, "color", e.target.value)}
                        className="w-full px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
