import { useState } from "react";
import { Layout, FileText } from "lucide-react";
import WebsiteSections from "./sections/WebsiteSections";
import CustomPages from "./sections/CustomPages";

const tabs = [
  { id: "sections", label: "Website Sections", icon: Layout },
  { id: "pages", label: "Custom Pages", icon: FileText },
];

export default function Pages() {
  const [activeTab, setActiveTab] = useState("sections");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-display text-navy">Pages</h1>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-lg p-1 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-white text-navy shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "sections" ? <WebsiteSections /> : <CustomPages />}
    </div>
  );
}
