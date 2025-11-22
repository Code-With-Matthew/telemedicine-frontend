"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Doctor, Appointment } from "../../types";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Star, Plus, X, User } from "lucide-react";
import { Skeleton } from "../../components/Skeleton";

export default function PatientDashboard() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  // Booking State
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [bookDate, setBookDate] = useState("");
  const [bookNotes, setBookNotes] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  const fetchData = async () => {
    try {
      const [docRes, appRes] = await Promise.all([
        api.get("/doctors"),
        api.get("/appointments")
      ]);
      setDoctors(docRes.data.data);
      setAppointments(appRes.data.data);

      // --- REM BUATAN (2.5 Detik) ---
      await new Promise(resolve => setTimeout(resolve, 700));

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchData(); }, []);

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingLoading(true);
    try {
      await api.post("/appointments", {
        doctor_id: selectedDoctor?.id,
        appointment_date: bookDate,
        notes: bookNotes
      });
      alert("Berhasil membuat janji temu!");
      setSelectedDoctor(null); setBookDate(""); setBookNotes("");
      fetchData();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      alert(error.response?.data?.message || "Gagal");
    } finally {
      setBookingLoading(false);
    }
  };

  // --- LOGIKA LOADING SKELETON ---
  if (loading) {
    return (
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 animate-in fade-in duration-500">
        {/* Kiri: List Dokter Skeleton */}
        <div className="xl:col-span-2 space-y-6">
           <div>
             <Skeleton className="h-10 w-64 mb-2" />
             <Skeleton className="h-4 w-40" />
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="p-6 bg-white rounded-2xl border border-slate-100">
                   <div className="flex items-center gap-4 mb-4">
                      <Skeleton className="h-14 w-14 rounded-full" />
                      <div>
                        <Skeleton className="h-5 w-32 mb-2" />
                        <Skeleton className="h-3 w-20" />
                      </div>
                   </div>
                   <Skeleton className="h-4 w-full mb-2" />
                   <Skeleton className="h-4 w-1/2 mb-6" />
                   <Skeleton className="h-10 w-full rounded-xl" />
                </div>
              ))}
           </div>
        </div>
        
        {/* Kanan: Riwayat Skeleton */}
        <div className="space-y-6">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-64 w-full rounded-2xl" />
            <Skeleton className="h-32 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      
      {/* --- KOLOM KIRI: PILIH DOKTER --- */}
      <div className="xl:col-span-2">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800">Temukan Spesialis</h2>
          <p className="text-slate-500 mt-1">Pilih dokter terbaik kami untuk konsultasi Anda.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {doctors.map((doc) => (
            <div key={doc.id} className="group bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-teal-100 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600">
                    <User size={28} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-800 group-hover:text-teal-600 transition-colors">{doc.user.name}</h3>
                    <p className="text-sm font-medium text-slate-400">{doc.specialization}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-amber-400 bg-amber-50 px-2 py-1 rounded-lg">
                    <Star size={12} fill="currentColor" />
                    <span className="text-xs font-bold text-amber-600">4.8</span>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Clock size={16} className="text-teal-500" />
                    <span>{doc.experience_years} Tahun Pengalaman</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={16} className="text-teal-500" />
                    <span>RS Medicare Jakarta</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                 <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400">Biaya Konsultasi</p>
                    <p className="text-lg font-bold text-slate-800">Rp {parseFloat(doc.consultation_fee).toLocaleString()}</p>
                 </div>
                 <button 
                    onClick={() => setSelectedDoctor(doc)}
                    className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-teal-600 transition-colors flex items-center gap-2"
                 >
                    Buat Janji <Plus size={16} />
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- KOLOM KANAN: RIWAYAT SAYA --- */}
      <div>
         <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Calendar className="text-teal-600" /> Jadwal Saya
         </h3>
         
         <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-2 h-fit">
            {appointments.length === 0 ? (
                <div className="p-8 text-center text-slate-400">
                    <p>Belum ada jadwal konsultasi.</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {appointments.map((app) => (
                        <div key={app.id} className="p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-slate-800">{app.doctor?.user.name}</h4>
                                <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide ${
                                    app.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                }`}>
                                    {app.status === 'scheduled' ? 'Terjadwal' : 'Selesai'}
                                </span>
                            </div>
                            <p className="text-xs text-slate-500 mb-3">{app.doctor?.specialization}</p>
                            
                            <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-100 p-2 rounded-lg">
                                <Calendar size={14} />
                                {new Date(app.appointment_date).toLocaleDateString()}
                                <span className="text-slate-300">|</span>
                                <Clock size={14} />
                                {new Date(app.appointment_date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                            </div>
                        </div>
                    ))}
                </div>
            )}
         </div>
      </div>

      {/* --- MODAL BOOKING (Luxury Style) --- */}
      {selectedDoctor && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-300">
            {/* Modal Header */}
            <div className="bg-slate-50 p-6 border-b border-slate-100 flex justify-between items-center">
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Konfirmasi Janji</h3>
                    <p className="text-xs text-slate-500">dengan dr. {selectedDoctor.user.name}</p>
                </div>
                <button onClick={() => setSelectedDoctor(null)} className="bg-white p-2 rounded-full shadow-sm hover:bg-red-50 hover:text-red-600 transition">
                    <X size={18} />
                </button>
            </div>
            
            <form onSubmit={handleBookAppointment} className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Pilih Waktu</label>
                <input 
                  type="datetime-local" 
                  required
                  className="w-full border border-slate-200 rounded-xl p-3.5 text-slate-800 focus:ring-2 focus:ring-teal-500 outline-none bg-slate-50/50"
                  value={bookDate}
                  onChange={(e) => setBookDate(e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Keluhan Medis</label>
                <textarea 
                  required
                  className="w-full border border-slate-200 rounded-xl p-3.5 text-slate-800 focus:ring-2 focus:ring-teal-500 outline-none bg-slate-50/50 min-h-[100px] resize-none"
                  placeholder="Jelaskan gejala yang Anda rasakan..."
                  value={bookNotes}
                  onChange={(e) => setBookNotes(e.target.value)}
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="w-full py-4 text-white bg-teal-600 rounded-2xl font-bold hover:bg-teal-700 disabled:bg-slate-300 transition-all shadow-lg shadow-teal-500/30"
                >
                  {bookingLoading ? "Memproses Jadwal..." : "Buat Janji Sekarang"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </motion.div>
  );
}