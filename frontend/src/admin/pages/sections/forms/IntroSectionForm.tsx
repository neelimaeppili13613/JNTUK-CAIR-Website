import { Plus, Trash2 } from "lucide-react";

interface Props {
  content: any;
  onChange: (c: any) => void;
}

export default function IntroSectionForm({ content, onChange }: Props) {
  const update = (key: string, value: any) => onChange({ ...content, [key]: value });

  const updatePillar = (index: number, key: string, value: string) => {
    const pillars = [...(content.pillars || [])];
    pillars[index] = { ...pillars[index], [key]: value };
    update("pillars", pillars);
  };

  const addPillar = () => {
    const pillars = [...(content.pillars || []), { icon: "Target", title: "", description: "" }];
    update("pillars", pillars);
  };

  const removePillar = (index: number) => {
    const pillars = (content.pillars || []).filter((_: any, i: number) => i !== index);
    update("pillars", pillars);
  };

  const updateImageStat = (index: number, key: string, value: string) => {
    const imageStats = [...(content.imageStats || [])];
    imageStats[index] = { ...imageStats[index], [key]: value };
    update("imageStats", imageStats);
  };

  const addImageStat = () => {
    const imageStats = [...(content.imageStats || []), { label: "", value: "" }];
    update("imageStats", imageStats);
  };

  const removeImageStat = (index: number) => {
    const imageStats = (content.imageStats || []).filter((_: any, i: number) => i !== index);
    update("imageStats", imageStats);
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
        <textarea
          value={content.heading || ""}
          onChange={(e) => update("heading", e.target.value)}
          rows={2}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Quote</label>
        <textarea
          value={content.quote || ""}
          onChange={(e) => update("quote", e.target.value)}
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

      {/* Pillars */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-slate-700">Pillars (Mission/Vision/Values)</label>
          <button onClick={addPillar} className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1">
            <Plus size={14} /> Add
          </button>
        </div>
        <div className="space-y-3">
          {(content.pillars || []).map((pillar: any, i: number) => (
            <div key={i} className="p-3 bg-slate-50 rounded-lg space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Icon (e.g. Target)"
                  value={pillar.icon}
                  onChange={(e) => updatePillar(i, "icon", e.target.value)}
                  className="w-32 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Title"
                  value={pillar.title}
                  onChange={(e) => updatePillar(i, "title", e.target.value)}
                  className="flex-1 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                />
                <button onClick={() => removePillar(i)} className="text-red-500 hover:text-red-700">
                  <Trash2 size={16} />
                </button>
              </div>
              <textarea
                placeholder="Description"
                value={pillar.description}
                onChange={(e) => updatePillar(i, "description", e.target.value)}
                rows={2}
                className="w-full px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Image Stats Overlay */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-slate-700">Image Stats Overlay</label>
          <button onClick={addImageStat} className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1">
            <Plus size={14} /> Add
          </button>
        </div>
        <div className="space-y-3">
          {(content.imageStats || []).map((stat: any, i: number) => (
            <div key={i} className="flex gap-2 items-center p-3 bg-slate-50 rounded-lg">
              <input
                type="text"
                placeholder="Label"
                value={stat.label}
                onChange={(e) => updateImageStat(i, "label", e.target.value)}
                className="flex-1 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
              />
              <input
                type="text"
                placeholder="Value"
                value={stat.value}
                onChange={(e) => updateImageStat(i, "value", e.target.value)}
                className="flex-1 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
              />
              <button onClick={() => removeImageStat(i)} className="text-red-500 hover:text-red-700">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
