import { useEffect, useState } from "react";
import { Megaphone } from "lucide-react";
import axios from "@/api/axios";

const BASE_URL = "hhttps://jntuk-cair-website.onrender.com";

interface Notification {
  id: number;
  title: string;
  link?: string | null;
  file_url?: string | null;   // ✅ support uploaded files
  category: string | null;
  created_at: string;
}

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get("/notifications/public");
        setNotifications(res.data);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  if (loading) {
    return (
      <div className="bg-ivory min-h-screen py-16 px-6 text-center text-slate-500">
        Loading notifications...
      </div>
    );
  }

  return (
    <div className="bg-ivory min-h-screen py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display text-navy mb-3">
            Notifications
          </h1>
          <p className="text-slate-500">
            Latest announcements and updates from JNTUK
          </p>
        </div>

        {/* Empty State */}
        {notifications.length === 0 && (
          <p className="text-center text-slate-500">
            No notifications available.
          </p>
        )}

        {/* Notifications */}
        <div className="space-y-4">
          {notifications.map((item) => {
            // ✅ Decide what to open (file > link)
            const openUrl = item.file_url
              ? `${BASE_URL}${item.file_url}`
              : item.link || null;

            const Wrapper: any = openUrl ? "a" : "div";

            return (
              <Wrapper
                key={item.id}
                href={openUrl || undefined}
                target={openUrl ? "_blank" : undefined}
                rel={openUrl ? "noopener noreferrer" : undefined}
                className="block bg-white rounded-xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                    <Megaphone className="w-5 h-5 text-gold" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-navy font-semibold">
                      {item.title}
                    </h3>

                    <p className="text-slate-400 text-sm mt-1">
                      {new Date(item.created_at).toLocaleDateString()}
                    </p>

                    {item.category && (
                      <span className="inline-block mt-3 px-3 py-1 text-xs bg-slate-100 text-slate-600 rounded-full">
                        {item.category}
                      </span>
                    )}
                  </div>
                </div>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </div>
  );
}