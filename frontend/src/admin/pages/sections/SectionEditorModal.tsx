import { useState } from "react";
import { X, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { updateSection, type PageSection } from "../../services/pageSection.api";
import HeroSectionForm from "./forms/HeroSectionForm";
import IntroSectionForm from "./forms/IntroSectionForm";
import FeaturesSectionForm from "./forms/FeaturesSectionForm";
import TopBarSectionForm from "./forms/TopBarSectionForm";
import FooterSectionForm from "./forms/FooterSectionForm";
import ContactInfoSectionForm from "./forms/ContactInfoSectionForm";
import GenericJsonForm from "./forms/GenericJsonForm";

interface Props {
  section: PageSection;
  onClose: () => void;
  onSaved: () => void;
}

const formMap: Record<string, React.ComponentType<{ content: any; onChange: (c: any) => void }>> = {
  hero: HeroSectionForm,
  intro: IntroSectionForm,
  features: FeaturesSectionForm,
  topbar: TopBarSectionForm,
  footer: FooterSectionForm,
  contact_info: ContactInfoSectionForm,
};

export default function SectionEditorModal({ section, onClose, onSaved }: Props) {
  const [title, setTitle] = useState(section.title);
  const [content, setContent] = useState<Record<string, any>>(section.content);
  const [isActive, setIsActive] = useState(section.is_active);
  const [submitting, setSubmitting] = useState(false);

  const FormComponent = formMap[section.section_key] || GenericJsonForm;

  const handleSave = async () => {
    setSubmitting(true);
    try {
      await updateSection(section.id, { title, content, is_active: isActive });
      toast.success("Section updated successfully");
      onSaved();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update section");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 overflow-y-auto py-8">
      <div className="bg-white rounded-xl w-full max-w-3xl mx-4">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b sticky top-0 bg-white rounded-t-xl z-10">
          <div>
            <h2 className="text-xl font-semibold text-navy">Edit: {section.title}</h2>
            <p className="text-sm text-slate-500">
              {section.page_group} / {section.section_key}
            </p>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-700">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-4 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Title + Active toggle */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Display Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-navy focus:outline-none"
              />
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-navy focus:ring-navy"
                />
                <span className="text-sm text-slate-700">Section Active</span>
              </label>
            </div>
          </div>

          <hr />

          {/* Dynamic Form */}
          <FormComponent content={content} onChange={setContent} />
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t bg-slate-50 rounded-b-xl">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg hover:bg-slate-100 text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={submitting}
            className="px-4 py-2 bg-navy text-white rounded-lg hover:bg-navy-light disabled:opacity-50 flex items-center gap-2 text-sm"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
