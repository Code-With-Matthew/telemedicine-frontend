"use client";

import { useEffect } from "react";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Stethoscope,
  Pill,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
  Plus
} from "lucide-react";
import Cookies from "js-cookie";
import Link from "next/link";

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setSidebarOpen] = useState(true); // Default terbuka di desktop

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

  // Menu Navigasi
  const menus = [
    { name: "Konsultasi Pasien", href: "/dashboard/doctor", icon: Stethoscope },
    { name: "Inventory Obat", href: "/dashboard/doctor/medicines", icon: Pill },
  ];

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-slate-50">

      {/* --- BACKGROUND ANIMATION (Breathing Blobs - Persisten) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div
          className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-teal-400 mix-blend-multiply filter blur-3xl opacity-20"
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 -right-20 h-96 w-96 rounded-full bg-blue-400 mix-blend-multiply filter blur-3xl opacity-20"
          animate={{ scale: [1, 1.1, 1], y: [0, 100, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* --- SIDEBAR (Glassmorphism) --- */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: isSidebarOpen ? 0 : -300 }}
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white/80 backdrop-blur-xl border-r border-slate-200 shadow-2xl transition-all duration-300 lg:relative lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Logo Area */}
          <div className="p-8">
            <div className="flex items-center gap-2 text-slate-800">
              <div className="bg-teal-600 text-white p-1.5 rounded-lg">
                <Plus size={24} strokeWidth={3} />
              </div>
              <h1 className="text-2xl font-bold tracking-tight">
                Medicare<span className="text-teal-600">+</span>
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-2 ml-1">Doctor Portal v1.0</p>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-4 space-y-2">
            <p className="px-4 text-xs font-semibold text-slate-400 uppercase mb-2">Main Menu</p>
            {menus.map((menu) => {
              const isActive = pathname === menu.href;
              return (
                <Link key={menu.href} href={menu.href}>
                  <div className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 cursor-pointer ${isActive
                    ? "bg-teal-50 text-teal-700 shadow-sm ring-1 ring-teal-200 font-semibold"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}>
                    <menu.icon size={20} />
                    <span>{menu.name}</span>
                    {isActive && <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-teal-600" />}
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* User Profile & Logout */}
          <div className="p-4 border-t border-slate-200 bg-slate-50/50">
            <div className="flex items-center gap-3 mb-4 px-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-teal-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg">
                Dr
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{userName}</p>
                <p className="text-xs text-slate-500">Spesialis</p>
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

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 relative z-10 overflow-y-auto h-screen">
        {/* Mobile Header Toggle */}
        <div className="lg:hidden p-4 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
          <span className="font-bold text-slate-800">Medicare+</span>
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 bg-slate-100 rounded-lg">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Page Content Injected Here */}
        <div className="p-6 lg:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}