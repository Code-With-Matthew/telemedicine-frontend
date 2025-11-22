"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Medicine } from "../../../types";
import { Plus, Pencil, Trash2, X, Search, Package } from "lucide-react";
import { motion } from "framer-motion";
// Pastikan path ini sesuai dengan lokasi komponen Skeleton Anda
import { Skeleton } from "../../../components/Skeleton";

export default function MedicinePage() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", category: "", stock: 0, price: 0, description: "" });

  const fetchMedicines = async () => {
    try {
      const response = await api.get("/medicines");
      setMedicines(response.data.data);

      await new Promise(resolve => setTimeout(resolve, 700));

    } catch (error) { console.error(error); } finally { setLoading(false); }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchMedicines(); }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus obat ini?")) return;
    try { await api.delete(`/medicines/${id}`); fetchMedicines(); } catch { alert("Gagal"); }
  };

  const openModal = (medicine?: Medicine) => {
    if (medicine) {
      setIsEditing(true); setCurrentId(medicine.id);
      setForm({
        name: medicine.product_name, category: medicine.info.category,
        stock: medicine.info.stock_left, price: 0, description: medicine.description
      });
    } else {
      setIsEditing(false); setCurrentId(null);
      setForm({ name: "", category: "", stock: 0, price: 0, description: "" });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing && currentId) await api.put(`/medicines/${currentId}`, form);
      else await api.post("/medicines", form);
      setIsModalOpen(false); fetchMedicines();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) { alert(error.response?.data?.message || "Error"); }
  };

  const filtered = medicines.filter(m => m.product_name.toLowerCase().includes(search.toLowerCase()));

  // --- LOGIKA LOADING SKELETON DITAMBAHKAN DI SINI ---
  if (loading) {
    return (
      <div className="animate-in fade-in duration-500">
        {/* Header Skeleton */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-32" />
          </div>
          <Skeleton className="h-12 w-40 rounded-xl" />
        </div>

        {/* Search Bar Skeleton */}
        <Skeleton className="h-16 w-full mb-6 rounded-2xl" />

        {/* Grid Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="p-5 border border-slate-100 rounded-2xl bg-white">
              <div className="flex justify-between mb-4">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <div className="flex gap-2">
                  <Skeleton className="h-8 w-8" />
                  <Skeleton className="h-8 w-8" />
                </div>
              </div>
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/4 mb-4" />
              <div className="flex justify-between pt-4 border-t border-slate-50">
                <Skeleton className="h-8 w-16" />
                <Skeleton className="h-8 w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- TAMPILAN UTAMA (Render jika loading false) ---
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>

      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Inventory Obat</h2>
          <p className="text-slate-500 mt-1">Kelola ketersediaan farmasi klinik.</p>
        </div>
        <button onClick={() => openModal()} className="bg-teal-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-teal-500/30 hover:bg-teal-700 transition flex items-center gap-2">
          <Plus size={20} /> Tambah Obat
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-6 flex items-center gap-3">
        <Search className="text-slate-400" />
        <input type="text" placeholder="Cari nama obat atau kategori..." className="flex-1 outline-none text-slate-800 placeholder-slate-400" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div key={item.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:border-teal-200 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-teal-50 text-teal-600 rounded-xl group-hover:bg-teal-600 group-hover:text-white transition-colors">
                <Package size={24} />
              </div>
              <div className="flex gap-1">
                <button onClick={() => openModal(item)} className="p-2 text-slate-400 hover:text-blue-600"><Pencil size={16} /></button>
                <button onClick={() => handleDelete(item.id)} className="p-2 text-slate-400 hover:text-red-600"><Trash2 size={16} /></button>
              </div>
            </div>
            <h3 className="font-bold text-lg text-slate-800 mb-1">{item.product_name}</h3>
            <p className="text-xs font-bold text-teal-600 bg-teal-50 inline-block px-2 py-1 rounded mb-4">{item.info.category}</p>

            <div className="flex justify-between items-center pt-4 border-t border-slate-50">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold">Stok</p>
                <p className={`font-bold ${item.info.stock_left < 10 ? 'text-red-500' : 'text-slate-700'}`}>{item.info.stock_left} Unit</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-400 uppercase font-bold">Harga</p>
                <p className="font-bold text-slate-700">{item.info.price_formatted}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 animate-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-800">{isEditing ? 'Edit Obat' : 'Tambah Obat'}</h3>
              <button onClick={() => setIsModalOpen(false)}><X className="text-slate-400 hover:text-slate-800" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Nama Obat" className="w-full border p-3 rounded-xl text-black" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              <div className="grid grid-cols-2 gap-4">
                <select className="border p-3 rounded-xl text-black bg-white" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} required>
                  <option value="">Kategori...</option><option value="Tablet">Tablet</option><option value="Sirup">Sirup</option><option value="Kapsul">Kapsul</option>
                </select>
                <input type="number" placeholder="Stok" className="border p-3 rounded-xl text-black" value={form.stock} onChange={e => setForm({ ...form, stock: parseInt(e.target.value) })} required />
              </div>
              <input type="number" placeholder="Harga (Rp)" className="w-full border p-3 rounded-xl text-black" value={form.price} onChange={e => setForm({ ...form, price: parseInt(e.target.value) })} required />
              <textarea placeholder="Deskripsi" className="w-full border p-3 rounded-xl text-black h-24" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}></textarea>
              <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-black transition">Simpan</button>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
}