import { Plus, Trash2 } from "lucide-react";

interface Props {
  content: any;
  onChange: (c: any) => void;
}

export default function HeroSectionForm({ content, onChange }: Props) {
  const update = (key: string, value: any) => onChange({ ...content, [key]: value });

  const updateButton = (index: number, key: string, value: string) => {
    const buttons = [...(content.buttons || [])];
    buttons[index] = { ...buttons[index], [key]: value };
    update("buttons", buttons);
  };

  const addButton = () => {
    const buttons = [...(content.buttons || []), { label: "", href: "", variant: "gold", icon: "ArrowRight" }];
    update("buttons", buttons);
  };

  const removeButton = (index: number) => {
    const buttons = (content.buttons || []).filter((_: any, i: number) => i !== index);
    update("buttons", buttons);
  };

  const updateStat = (index: number, key: string, value: string) => {
    const stats = [...(content.stats || [])];
    stats[index] = { ...stats[index], [key]: value };
    update("stats", stats);
  };

  const addStat = () => {
    const stats = [...(content.stats || []), { value: "", label: "", icon: "Globe" }];
    update("stats", stats);
  };

  const removeStat = (index: number) => {
    const stats = (content.stats || []).filter((_: any, i: number) => i !== index);
    update("stats", stats);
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
        <label className="block text-sm font-medium text-slate-700 mb-1">Headline</label>
        <textarea
          value={content.headline || ""}
          onChange={(e) => update("headline", e.target.value)}
          rows={2}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
        <textarea
          value={content.description || ""}
          onChange={(e) => update("description", e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
        />
      </div>

      {/* Buttons */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-slate-700">CTA Buttons</label>
          <button onClick={addButton} className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1">
            <Plus size={14} /> Add
          </button>
        </div>
        <div className="space-y-3">
          {(content.buttons || []).map((btn: any, i: number) => (
            <div key={i} className="flex gap-2 items-start p-3 bg-slate-50 rounded-lg">
              <div className="flex-1 grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Label"
                  value={btn.label}
                  onChange={(e) => updateButton(i, "label", e.target.value)}
                  className="px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="URL (optional)"
                  value={btn.href}
                  onChange={(e) => updateButton(i, "href", e.target.value)}
                  className="px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                />
                <select
                  value={btn.variant}
                  onChange={(e) => updateButton(i, "variant", e.target.value)}
                  className="px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                >
                  <option value="gold">Gold (Primary)</option>
                  <option value="white">White (Secondary)</option>
                </select>
                <input
                  type="text"
                  placeholder="Icon name"
                  value={btn.icon}
                  onChange={(e) => updateButton(i, "icon", e.target.value)}
                  className="px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                />
              </div>
              <button onClick={() => removeButton(i)} className="text-red-500 hover:text-red-700 mt-1">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-slate-700">Stats</label>
          <button onClick={addStat} className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1">
            <Plus size={14} /> Add
          </button>
        </div>
        <div className="space-y-3">
          {(content.stats || []).map((stat: any, i: number) => (
            <div key={i} className="flex gap-2 items-center p-3 bg-slate-50 rounded-lg">
              <input
                type="text"
                placeholder="Value (e.g. 50+)"
                value={stat.value}
                onChange={(e) => updateStat(i, "value", e.target.value)}
                className="flex-1 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
              />
              <input
                type="text"
                placeholder="Label"
                value={stat.label}
                onChange={(e) => updateStat(i, "label", e.target.value)}
                className="flex-1 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
              />
              <input
                type="text"
                placeholder="Icon"
                value={stat.icon}
                onChange={(e) => updateStat(i, "icon", e.target.value)}
                className="w-28 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
              />
              <button onClick={() => removeStat(i)} className="text-red-500 hover:text-red-700">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
