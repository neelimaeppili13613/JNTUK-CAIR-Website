import { useState, useEffect } from "react";
import { Bell, ExternalLink } from "lucide-react";
import axios from "axios";

type Notification = {
  id: number;
  title: string;
  file_url: string;
  is_active: boolean;
};

const BASE_URL = import.meta.env.VITE_API_URl;

export default function NotificationTicker() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/api/notifications`
        );

        console.log("API DATA:", response.data);

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.notifications;

        const activeItems = data.filter(
          (n: Notification) => n.is_active
        );

        setNotifications(activeItems);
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
      <div className="bg-red-500 text-white text-center p-2">
        Loading notifications...
      </div>
    );
  }

  if (notifications.length === 0) {
    return (
      <div className="bg-yellow-500 text-black text-center p-2">
        No notifications found
      </div>
    );
  }

  return (
    <div className="bg-[#0f172a] border-t border-[#d4a853] border-b border-[#d4a853] overflow-hidden shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center gap-4">

        {/* Label */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-6 h-6 rounded-md bg-[#d4a853] flex items-center justify-center">
            <Bell className="w-3.5 h-3.5 text-[#0f172a]" />
          </div>
          <span className="text-[#d4a853] text-xs font-semibold uppercase tracking-wider hidden sm:inline">
            Notifications
          </span>
        </div>

        {/* Ticker */}
        <div className="flex-1 overflow-hidden relative">
          <div className="animate-marquee whitespace-nowrap flex gap-8">
            {[...notifications, ...notifications].map((item, index) => (
              <a
                key={`${item.id}-${index}`}
                href={`${BASE_URL}${item.file_url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/80 hover:text-[#d4a853] transition-colors text-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4a853]" />
                {item.title}
                <ExternalLink className="w-3 h-3 opacity-50" />
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}