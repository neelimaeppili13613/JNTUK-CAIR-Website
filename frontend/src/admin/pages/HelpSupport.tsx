import { BookOpen } from "lucide-react";

export default function HelpSupport() {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-10">

      {/* Header */}
      <div className="flex items-center gap-3 border-b pb-4">
        <BookOpen className="text-gold w-7 h-7" />
        <div>
          <h1 className="text-3xl font-bold text-navy">
            Help & Support
          </h1>
          <p className="text-slate-500 text-sm">
            Admin Panel Documentation & Usage Guide
          </p>
        </div>
      </div>

      {/* Simplified Guide */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-navy border-l-4 border-gold pl-3">
          How to Use the Admin Panel
        </h2>

        <div className="space-y-5">

          <div>
            <h3 className="font-semibold text-lg">Login</h3>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-slate-600">
              <li>Enter your registered email and password.</li>
              <li>Click Login to access the dashboard.</li>
              <li>Always sign out after completing your work.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Menus</h3>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-slate-600">
              <li>Create navigation items.</li>
              <li>Set position to control order.</li>
              <li>Toggle Active to show/hide.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Pages</h3>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-slate-600">
              <li>Add title, slug, and content.</li>
              <li>Select Draft or Published status.</li>
              <li>Only Published pages are visible publicly.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Notifications</h3>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-slate-600">
              <li>Set start and end dates.</li>
              <li>Enable scrolling if needed.</li>
              <li>Activate to make visible.</li>
            </ul>
          </div>

        </div>
      </section>

      {/* Technical Section */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-navy border-l-4 border-gold pl-3">
          Technical Architecture
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white shadow-sm rounded-xl p-5">
            <h3 className="font-semibold text-lg text-navy mb-2">Frontend</h3>
            <ul className="list-disc pl-6 space-y-1 text-slate-600">
              <li>React + TypeScript</li>
              <li>Vite Development Server</li>
              <li>TailwindCSS Styling</li>
              <li>Axios API Integration</li>
              <li>React Router Navigation</li>
            </ul>
          </div>

          <div className="bg-white shadow-sm rounded-xl p-5">
            <h3 className="font-semibold text-lg text-navy mb-2">Backend</h3>
            <ul className="list-disc pl-6 space-y-1 text-slate-600">
              <li>Node.js + Express</li>
              <li>PostgreSQL Database</li>
              <li>JWT Authentication</li>
              <li>bcrypt Password Hashing</li>
              <li>Multer File Uploads</li>
            </ul>
          </div>

        </div>
      </section>

    </div>
  );
}