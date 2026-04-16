interface Props {
  content: any;
  onChange: (c: any) => void;
}

export default function TopBarSectionForm({ content, onChange }: Props) {
  const update = (key: string, value: string) => onChange({ ...content, [key]: value });

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Accreditation Badge</label>
        <input
          type="text"
          value={content.accreditation || ""}
          onChange={(e) => update("accreditation", e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Tagline</label>
        <input
          type="text"
          value={content.tagline || ""}
          onChange={(e) => update("tagline", e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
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
          <label className="block text-sm font-medium text-slate-700 mb-1">Phone Link</label>
          <input
            type="text"
            value={content.phoneHref || ""}
            onChange={(e) => update("phoneHref", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
            placeholder="tel:+918842300900"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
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
          <label className="block text-sm font-medium text-slate-700 mb-1">Email Link</label>
          <input
            type="text"
            value={content.emailHref || ""}
            onChange={(e) => update("emailHref", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
            placeholder="mailto:email@example.com"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
        <input
          type="text"
          value={content.location || ""}
          onChange={(e) => update("location", e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
        />
      </div>
    </div>
  );
}
