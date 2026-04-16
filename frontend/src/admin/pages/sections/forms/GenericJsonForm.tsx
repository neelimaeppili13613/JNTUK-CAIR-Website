import { useState } from "react";

interface Props {
  content: any;
  onChange: (c: any) => void;
}

export default function GenericJsonForm({ content, onChange }: Props) {
  const [raw, setRaw] = useState(JSON.stringify(content, null, 2));
  const [error, setError] = useState<string | null>(null);

  const handleChange = (value: string) => {
    setRaw(value);
    try {
      const parsed = JSON.parse(value);
      setError(null);
      onChange(parsed);
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700">
        Raw JSON Content
      </label>
      <p className="text-xs text-slate-500">
        Edit the raw JSON data for this section. Make sure it's valid JSON before saving.
      </p>
      <textarea
        value={raw}
        onChange={(e) => handleChange(e.target.value)}
        rows={16}
        className={`w-full px-3 py-2 border rounded-lg font-mono text-sm focus:ring-2 focus:outline-none ${
          error ? "border-red-300 focus:ring-red-200" : "focus:ring-navy"
        }`}
        spellCheck={false}
      />
      {error && (
        <p className="text-sm text-red-600">Invalid JSON: {error}</p>
      )}
    </div>
  );
}
