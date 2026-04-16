import { Plus, Trash2 } from "lucide-react";

interface Props {
  content: any;
  onChange: (c: any) => void;
}

export default function FooterSectionForm({ content, onChange }: Props) {
  const update = (key: string, value: any) => onChange({ ...content, [key]: value });

  const updateLink = (listKey: string, index: number, key: string, value: string) => {
    const list = [...(content[listKey] || [])];
    list[index] = { ...list[index], [key]: value };
    update(listKey, list);
  };

  const addLink = (listKey: string, template: any) => {
    const list = [...(content[listKey] || []), template];
    update(listKey, list);
  };

  const removeLink = (listKey: string, index: number) => {
    const list = (content[listKey] || []).filter((_: any, i: number) => i !== index);
    update(listKey, list);
  };

  return (
    <div className="space-y-6">
      {/* Brand */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Brand Title</label>
          <input
            type="text"
            value={content.brandTitle || ""}
            onChange={(e) => update("brandTitle", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Brand Subtitle</label>
          <input
            type="text"
            value={content.brandSubtitle || ""}
            onChange={(e) => update("brandSubtitle", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
        <textarea
          value={content.description || ""}
          onChange={(e) => update("description", e.target.value)}
          rows={2}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
        />
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
          <input
            type="text"
            value={content.address || ""}
            onChange={(e) => update("address", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
          <input
            type="text"
            value={content.phone || ""}
            onChange={(e) => update("phone", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
          <input
            type="text"
            value={content.email || ""}
            onChange={(e) => update("email", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Office Hours</label>
          <input
            type="text"
            value={content.hours || ""}
            onChange={(e) => update("hours", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
          />
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-slate-700">Quick Links</label>
          <button
            onClick={() => addLink("quickLinks", { label: "", href: "" })}
            className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            <Plus size={14} /> Add
          </button>
        </div>
        <div className="space-y-2">
          {(content.quickLinks || []).map((link: any, i: number) => (
            <div key={i} className="flex gap-2 items-center p-2 bg-slate-50 rounded-lg">
              <input
                type="text"
                placeholder="Label"
                value={link.label}
                onChange={(e) => updateLink("quickLinks", i, "label", e.target.value)}
                className="flex-1 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
              />
              <input
                type="text"
                placeholder="URL"
                value={link.href}
                onChange={(e) => updateLink("quickLinks", i, "href", e.target.value)}
                className="flex-1 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
              />
              <button onClick={() => removeLink("quickLinks", i)} className="text-red-500 hover:text-red-700">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Social Links */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-slate-700">Social Links</label>
          <button
            onClick={() => addLink("socialLinks", { label: "", href: "" })}
            className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            <Plus size={14} /> Add
          </button>
        </div>
        <div className="space-y-2">
          {(content.socialLinks || []).map((link: any, i: number) => (
            <div key={i} className="flex gap-2 items-center p-2 bg-slate-50 rounded-lg">
              <input
                type="text"
                placeholder="Label"
                value={link.label}
                onChange={(e) => updateLink("socialLinks", i, "label", e.target.value)}
                className="flex-1 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
              />
              <input
                type="text"
                placeholder="URL"
                value={link.href}
                onChange={(e) => updateLink("socialLinks", i, "href", e.target.value)}
                className="flex-1 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
              />
              <button onClick={() => removeLink("socialLinks", i)} className="text-red-500 hover:text-red-700">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Copyright Text</label>
        <input
          type="text"
          value={content.copyright || ""}
          onChange={(e) => update("copyright", e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
        />
      </div>
    </div>
  );
}
