"use client";

// Tambahkan 'AxiosError' jika ingin strict
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Appointment } from "../../types";
import { motion } from "framer-motion";
import { Calendar, Clock, User, Activity, CheckCircle2 } from "lucide-react";
// Import Skeleton (Mundur 2 folder ke components)
import { Skeleton } from "../../components/Skeleton";

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  // State Form
  const [selectedAppt, setSelectedAppt] = useState<number | null>(null);
  const [diagnosis, setDiagnosis] = useState("");
  const [treatment, setTreatment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchAppointments = async () => {
    try {
      const response = await api.get("/appointments");

      await new Promise(resolve => setTimeout(resolve, 700));
      setAppointments(response.data.data);
    } catch (error) {
      console.error("Error", error);
    } finally {
      setLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchAppointments(); }, []);

  const handleSubmitRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/medical-records", {
        appointment_id: selectedAppt,
        diagnosis, treatment_plan: treatment
      });
      alert("Rekam medis disimpan!");
      setSelectedAppt(null); setDiagnosis(""); setTreatment("");
      fetchAppointments();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        alert(error.response?.data?.message || "Gagal");
    } finally {
        setSubmitting(false);
    }
  };

  // --- LOGIKA LOADING SKELETON DITAMBAHKAN DI SINI ---
  if (loading) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        {/* Header Skeleton */}
        <div>
            <Skeleton className="h-10 w-64 mb-2" />
            <Skeleton className="h-4 w-48" />
        </div>

        {/* Stats Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton className="h-28 w-full rounded-2xl" />
            <Skeleton className="h-28 w-full rounded-2xl" />
            {/* <Skeleton className="h-28 w-full rounded-2xl" /> */}
        </div>

        {/* List Antrian Skeleton */}
        <div>
            <Skeleton className="h-8 w-40 mb-4" /> {/* Judul Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100">
                        <div className="flex justify-between mb-4">
                            <div className="flex gap-3">
                                <Skeleton className="h-12 w-12 rounded-full" /> {/* Avatar */}
                                <div className="space-y-2">
                                    <Skeleton className="h-5 w-32" /> {/* Nama */}
                                    <Skeleton className="h-3 w-20" /> {/* Gender */}
                                </div>
                            </div>
                            <Skeleton className="h-6 w-24 rounded-full" /> {/* Badge */}
                        </div>
                        <Skeleton className="h-20 w-full rounded-xl mb-4" /> {/* Keluhan */}
                        <Skeleton className="h-12 w-full rounded-xl" /> {/* Tombol Aksi */}
                    </div>
                ))}
            </div>
        </div>
      </div>
    );
  }

  // Pisahkan Pasien: Pending vs Selesai
  const pending = appointments.filter(a => a.status === 'scheduled');
  const completed = appointments.filter(a => a.status === 'completed');

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      
      {/* Header Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Konsultasi Pasien</h2>
        <p className="text-slate-500 mt-1">Kelola antrian dan rekam medis hari ini.</p>
      </div>

      {/* Stats Cards Sederhana */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-white/50 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><User size={24} /></div>
            <div>
                <h3 className="text-2xl font-bold text-slate-800">{pending.length}</h3>
                <p className="text-xs text-slate-500 uppercase font-bold">Menunggu</p>
            </div>
        </div>
        <div className="bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-white/50 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-xl"><CheckCircle2 size={24} /></div>
            <div>
                <h3 className="text-2xl font-bold text-slate-800">{completed.length}</h3>
                <p className="text-xs text-slate-500 uppercase font-bold">Selesai</p>
            </div>
        </div>
      </div>

      {/* List Antrian (Grid Layout) */}
      <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
        <Activity className="text-teal-600"/> Antrian Pasien
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {pending.length === 0 && (
            <div className="col-span-full p-10 text-center bg-white/50 rounded-2xl border border-dashed border-slate-300 text-slate-400">
                Tidak ada pasien yang menunggu saat ini.
            </div>
        )}

        {pending.map((appt) => (
            <div key={appt.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-lg">
                            {appt.patient?.user.name.charAt(0)}
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-slate-800">{appt.patient?.user.name}</h4>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <span className="bg-slate-100 px-2 py-0.5 rounded">{appt.patient?.gender}</span>
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">
                            <Clock size={12} /> Menunggu
                        </span>
                    </div>
                </div>
                
                <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 mb-4">
                    <p className="text-xs text-yellow-600 font-bold mb-1">KELUHAN UTAMA</p>
                    <p className="text-slate-700 text-sm">{appt.notes || "-"}</p>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
                    <Calendar size={14} /> {new Date(appt.appointment_date).toLocaleString()}
                </div>

                {selectedAppt === appt.id ? (
                    <form onSubmit={handleSubmitRecord} className="bg-slate-50 p-4 rounded-xl border border-slate-200 animate-in fade-in zoom-in duration-300">
                        <h4 className="font-bold text-slate-800 mb-3">Formulir Pemeriksaan</h4>
                        <input type="text" required className="w-full mb-3 p-3 rounded-lg border text-slate-800 text-sm" placeholder="Diagnosa Medis" value={diagnosis} onChange={e => setDiagnosis(e.target.value)} />
                        <textarea required className="w-full mb-3 p-3 rounded-lg border text-slate-800 text-sm" placeholder="Resep & Tindakan" value={treatment} onChange={e => setTreatment(e.target.value)} />
                        <div className="flex gap-2">
                            <button type="submit" disabled={submitting} className="flex-1 bg-teal-600 text-white py-2 rounded-lg text-sm font-bold hover:bg-teal-700">{submitting ? 'Menyimpan...' : 'Simpan Data'}</button>
                            <button type="button" onClick={() => setSelectedAppt(null)} className="px-4 bg-slate-200 text-slate-600 rounded-lg text-sm font-bold">Batal</button>
                        </div>
                    </form>
                ) : (
                    <button onClick={() => setSelectedAppt(appt.id)} className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold text-sm hover:bg-slate-800 transition shadow-lg shadow-slate-900/10">
                        Periksa Pasien Ini
                    </button>
                )}
            </div>
        ))}
      </div>
    </motion.div>
  );
}