import { Plus, Trash2 } from "lucide-react";

interface Props {
  content: any;
  onChange: (c: any) => void;
}

export default function ContactInfoSectionForm({ content, onChange }: Props) {
  const update = (key: string, value: any) => onChange({ ...content, [key]: value });

  const updateContactItem = (index: number, key: string, value: string) => {
    const contactItems = [...(content.contactItems || [])];
    contactItems[index] = { ...contactItems[index], [key]: value };
    update("contactItems", contactItems);
  };

  const addContactItem = () => {
    const contactItems = [...(content.contactItems || []), { icon: "MapPin", title: "", content: "", link: "" }];
    update("contactItems", contactItems);
  };

  const removeContactItem = (index: number) => {
    const contactItems = (content.contactItems || []).filter((_: any, i: number) => i !== index);
    update("contactItems", contactItems);
  };

  const updateSocialLink = (index: number, key: string, value: string) => {
    const socialLinks = [...(content.socialLinks || [])];
    socialLinks[index] = { ...socialLinks[index], [key]: value };
    update("socialLinks", socialLinks);
  };

  const addSocialLink = () => {
    const socialLinks = [...(content.socialLinks || []), { icon: "Globe", href: "", label: "" }];
    update("socialLinks", socialLinks);
  };

  const removeSocialLink = (index: number) => {
    const socialLinks = (content.socialLinks || []).filter((_: any, i: number) => i !== index);
    update("socialLinks", socialLinks);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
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

      {/* Contact Items */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-slate-700">Contact Items</label>
          <button onClick={addContactItem} className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1">
            <Plus size={14} /> Add
          </button>
        </div>
        <div className="space-y-3">
          {(content.contactItems || []).map((item: any, i: number) => (
            <div key={i} className="p-3 bg-slate-50 rounded-lg space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Icon (e.g. MapPin)"
                  value={item.icon}
                  onChange={(e) => updateContactItem(i, "icon", e.target.value)}
                  className="w-28 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Title"
                  value={item.title}
                  onChange={(e) => updateContactItem(i, "title", e.target.value)}
                  className="flex-1 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                />
                <button onClick={() => removeContactItem(i)} className="text-red-500 hover:text-red-700">
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Content text"
                  value={item.content}
                  onChange={(e) => updateContactItem(i, "content", e.target.value)}
                  className="px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Link (optional)"
                  value={item.link || ""}
                  onChange={(e) => updateContactItem(i, "link", e.target.value)}
                  className="px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Social Links */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-slate-700">Social Links</label>
          <button onClick={addSocialLink} className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1">
            <Plus size={14} /> Add
          </button>
        </div>
        <div className="space-y-2">
          {(content.socialLinks || []).map((link: any, i: number) => (
            <div key={i} className="flex gap-2 items-center p-2 bg-slate-50 rounded-lg">
              <input
                type="text"
                placeholder="Icon"
                value={link.icon}
                onChange={(e) => updateSocialLink(i, "icon", e.target.value)}
                className="w-24 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
              />
              <input
                type="text"
                placeholder="Label"
                value={link.label}
                onChange={(e) => updateSocialLink(i, "label", e.target.value)}
                className="flex-1 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
              />
              <input
                type="text"
                placeholder="URL"
                value={link.href}
                onChange={(e) => updateSocialLink(i, "href", e.target.value)}
                className="flex-1 px-2 py-1.5 border rounded text-sm focus:ring-1 focus:ring-navy focus:outline-none"
              />
              <button onClick={() => removeSocialLink(i)} className="text-red-500 hover:text-red-700">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Map Embed URL</label>
          <input
            type="text"
            value={content.mapEmbedUrl || ""}
            onChange={(e) => update("mapEmbedUrl", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Map Link URL</label>
          <input
            type="text"
            value={content.mapLinkUrl || ""}
            onChange={(e) => update("mapLinkUrl", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Map Label</label>
        <input
          type="text"
          value={content.mapLabel || ""}
          onChange={(e) => update("mapLabel", e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
        />
      </div>
    </div>
  );
}
