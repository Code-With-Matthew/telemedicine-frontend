"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  CalendarClock,
  LogOut,
  Menu,
  X,
  Plus
} from "lucide-react";
import Cookies from "js-cookie";
import Link from "next/link";

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      const name = Cookies.get("user_name");
      if (name) setUserName(name);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    Cookies.remove("auth_token");
    Cookies.remove("user_role");
    router.push("/");
  };

  const menus = [
    { name: "Cari Dokter", href: "/dashboard/patient", icon: LayoutGrid },
    // Bisa ditambah menu lain nanti, misal: Profile, Settings
    { name: "Riwayat Janji", href: "/dashboard/patient", icon: CalendarClock },
  ];

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-slate-50">

      {/* --- BACKGROUND ANIMATION --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div
          className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-teal-400 mix-blend-multiply filter blur-3xl opacity-20"
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-400 mix-blend-multiply filter blur-3xl opacity-20"
          animate={{ scale: [1, 1.1, 1], y: [0, -50, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* --- SIDEBAR --- */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: isSidebarOpen ? 0 : -300 }}
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white/80 backdrop-blur-xl border-r border-slate-200 shadow-2xl transition-all duration-300 lg:relative lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          <div className="p-8">
            <div className="flex items-center gap-2 text-slate-800">
              <div className="bg-teal-600 text-white p-1.5 rounded-lg">
                <Plus size={24} strokeWidth={3} />
              </div>
              <h1 className="text-2xl font-bold tracking-tight">
                Medicare<span className="text-teal-600">+</span>
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-2 ml-1">Patient Portal</p>
          </div>

          <nav className="flex-1 px-4 space-y-2">
            <p className="px-4 text-xs font-semibold text-slate-400 uppercase mb-2">Menu</p>
            {menus.map((menu, idx) => (
              <Link key={idx} href={menu.href}>
                <div className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 cursor-pointer ${pathname === menu.href
                    ? "bg-teal-50 text-teal-700 shadow-sm ring-1 ring-teal-200 font-semibold"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}>
                  <menu.icon size={20} />
                  <span>{menu.name}</span>
                </div>
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-200 bg-slate-50/50">
            <div className="flex items-center gap-3 mb-4 px-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold shadow-lg">
                {userName.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{userName || "Pasien"}</p>
                <p className="text-xs text-teal-600 font-semibold">Premium Member</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 py-2.5 rounded-xl hover:bg-red-100 transition-colors text-sm font-medium"
            >
              <LogOut size={18} /> Sign Out
            </button>
          </div>
        </div>
      </motion.aside>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 relative z-10 overflow-y-auto h-screen">
        <div className="lg:hidden p-4 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
          <span className="font-bold text-slate-800">Medicare+</span>
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 bg-slate-100 rounded-lg">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <div className="p-6 lg:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}