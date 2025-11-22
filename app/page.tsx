"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import Cookies from "js-cookie";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Plus } from "lucide-react"; 
export default function Login() {
  const router = useRouter();

  // State Form
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // State UI
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await api.post("/login", { email, password });
      const { token, user } = response.data.data;

      Cookies.set("auth_token", token, { expires: 7 });
      Cookies.set("user_role", user.role);
      Cookies.set("user_name", user.name);

      setTimeout(() => {
        if (user.role === "doctor") router.push("/dashboard/doctor");
        else router.push("/dashboard/patient");
      }, 500);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.response?.data?.message || "Kredensial tidak valid");
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50">

      {/* --- BACKGROUND ANIMATION (Breathing Blobs) --- */}
      {/* Blob 1: Teal (Healing) - Gerak Melingkar Lambat */}
      <motion.div
        className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-teal-400 mix-blend-multiply filter blur-3xl opacity-30"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15, // Sangat lambat (15 detik)
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Blob 2: Blue (Trust) - Gerak Berlawanan */}
      <motion.div
        className="absolute top-1/4 -right-20 h-96 w-96 rounded-full bg-blue-400 mix-blend-multiply filter blur-3xl opacity-30"
        animate={{
          x: [0, -80, 0],
          y: [0, 100, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Blob 3: Emerald (Growth) - Di Bawah */}
      <motion.div
        className="absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-emerald-300 mix-blend-multiply filter blur-3xl opacity-30"
        animate={{
          x: [0, 50, 0],
          y: [0, -50, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* --- CARD LOGIN --- */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md rounded-3xl bg-white/60 p-8 shadow-2xl backdrop-blur-md border border-white/40"
      >
        {/* Logo Branding: Medicare+ */}
        <div className="mb-8 text-center">
          <motion.div
            initial={{ rotate: -10, scale: 0.8 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-lg shadow-teal-500/30"
          >
            {/* Ikon Plus merepresentasikan 'Plus' di Medicare+ */}
            <Plus size={32} strokeWidth={3} />
          </motion.div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-800">
            Medicare<span className="text-teal-600">+</span>
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-2 uppercase tracking-widest">
            Premium Healthcare Access
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="mb-6 flex items-center rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 border border-red-100"
          >
            <span className="mr-2 font-bold">!</span> {error}
          </motion.div>
        )}

        {/* Form Inputs */}
        <form onSubmit={handleLogin} className="space-y-5">

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 ml-1">EMAIL ACCESS</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 group-focus-within:text-teal-600 transition-colors">
                <Mail size={20} />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="block w-full rounded-xl border-0 bg-white/80 py-3.5 pl-12 pr-4 text-slate-800 shadow-sm ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-teal-500 sm:text-sm sm:leading-6 transition-all"
                placeholder="doctor@medicare.plus"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 ml-1">SECURE KEY</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 group-focus-within:text-teal-600 transition-colors">
                <Lock size={20} />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="block w-full rounded-xl border-0 bg-white/80 py-3.5 pl-12 pr-12 text-slate-800 shadow-sm ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-teal-500 sm:text-sm sm:leading-6 transition-all"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-600" />
              <label htmlFor="remember-me" className="ml-2 block text-xs text-slate-600">Ingat Saya</label>
            </div>
            <a href="#" className="text-xs font-semibold text-teal-600 hover:text-teal-500">Lupa akses?</a>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center gap-2 rounded-xl bg-slate-900 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Authenticating...
              </span>
            ) : (
              <>
                Sign In to Portal <ArrowRight size={18} />
              </>
            )}
          </motion.button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400">
            Belum terdaftar sebagai mitra? <a href="#" className="font-semibold text-teal-600 hover:text-teal-500">Hubungi Admin</a>
          </p>
        </div>
      </motion.div>

      {/* Footer Copyright Absolute */}
      <div className="absolute bottom-4 text-[10px] text-slate-400 uppercase tracking-wider">
        Medicare+ Secure System v1.0
      </div>
    </div>
  );
}