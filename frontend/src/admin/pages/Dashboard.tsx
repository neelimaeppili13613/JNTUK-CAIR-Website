import {
  Shield,
  MenuSquare,
  Megaphone,
  Bell,
  ChevronRight,
  Calendar,
  FileSignature,
  IndianRupee,
} from "lucide-react";

import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import axios from "@/api/axios"; // adjust if path differs

interface StatCard {
  title: string;
  value: number;
  icon: any;
  color: string;
}

interface Admin {
  id: number;
  name: string;
  email: string;
  last_login?: string;
}

export default function Dashboard() {
  const [stats, setStats] = useState<StatCard[]>([]);
  const [recentAdmins, setRecentAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);

  const today = new Date().toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [adminsRes, menusRes, notificationsRes] = await Promise.all([
          axios.get("/admins"),
          axios.get("/menus"),
          axios.get("/notifications"),
        ]);

        setStats([
          {
            title: "Total Admins",
            value: adminsRes.data.length,
            icon: Shield,
            color: "bg-blue-500",
          },
          {
            title: "Total Menus",
            value: menusRes.data.length,
            icon: MenuSquare,
            color: "bg-emerald-500",
          },
          {
            title: "Total Notifications",
            value: notificationsRes.data.length,
            icon: Megaphone,
            color: "bg-violet-500",
          },
        ]);

        // Assuming backend sends last_login field
        const sortedAdmins = [...adminsRes.data]
          .sort(
            (a, b) =>
              new Date(b.last_login || 0).getTime() -
              new Date(a.last_login || 0).getTime()
          )
          .slice(0, 5);

        setRecentAdmins(sortedAdmins);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display text-navy">Dashboard</h1>
          <p className="text-slate-500 mt-1">
            Overview of your CMS activity
          </p>
        </div>

        {/* Current Date */}
        <div className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 text-sm font-medium flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          {today}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white rounded-2xl p-6 border border-slate-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}
              >
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>

            <h3 className="text-3xl font-display text-navy">
              {loading ? "..." : stat.value}
            </h3>
            <p className="text-slate-500 text-sm">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Admin Logins */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-xl font-display text-navy">
              Recent Admin Logins
            </h2>
          </div>

          <div className="divide-y divide-slate-100">
            {recentAdmins.map((admin) => (
              <div key={admin.id} className="p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-navy font-medium">{admin.name}</p>
                    <p className="text-slate-500 text-sm">{admin.email}</p>
                  </div>
                  <span className="text-slate-400 text-xs">
                    {admin.last_login
                      ? new Date(admin.last_login).toLocaleString()
                      : "N/A"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-br from-navy to-navy-light rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
              <Bell className="w-5 h-5 text-gold" />
            </div>
            <h3 className="text-lg font-display">Quick Actions</h3>
          </div>

          <div className="space-y-3">
            <NavLink
              to="/admin/menus"
              className="block w-full px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-sm transition flex justify-between"
            >
              Add Menu <ChevronRight className="w-4 h-4" />
            </NavLink>

            <NavLink
              to="/admin/mou"
              className="block w-full px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-sm transition flex justify-between"
            >
              Add MOU <FileSignature className="w-4 h-4" />
            </NavLink>

            <NavLink
              to="/admin/fees"
              className="block w-full px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-sm transition flex justify-between"
            >
              Add Fee <IndianRupee className="w-4 h-4" />
            </NavLink>

            <NavLink
              to="/admin/notifications"
              className="block w-full px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-sm transition flex justify-between"
            >
              Add Notification <Megaphone className="w-4 h-4" />
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}