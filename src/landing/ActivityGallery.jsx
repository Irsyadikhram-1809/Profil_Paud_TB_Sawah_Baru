import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar } from "lucide-react";
import { base44 } from "@/api/base44Client";

const DEFAULT_GALLERY = [
  { id: "d1", image_url: "https://media.base44.com/images/public/6a01c08714b19d33b0818818/0a91aee37_IMG_20260511_184726.jpg", caption: "Belajar Bersama Guru", description: "Kegiatan belajar mengajar yang menyenangkan bersama guru-guru berpengalaman." },
  { id: "d2", image_url: "https://media.base44.com/images/public/6a01c08714b19d33b0818818/ef4028676_IMG_20260511_184835.jpg", caption: "Kebersamaan Siswa & Guru", description: "Momen kebersamaan antara siswa dan guru dalam suasana yang penuh kehangatan." },
  { id: "d3", image_url: "https://media.base44.com/images/public/6a01c08714b19d33b0818818/ef1aa7671_IMG_20260511_184924.jpg", caption: "Sholat Berjamaah", description: "Pembentukan karakter islami melalui kegiatan sholat berjamaah rutin." },
  { id: "d4", image_url: "https://media.base44.com/images/public/6a01c08714b19d33b0818818/dabf6eae6_IMG_20260511_184947.jpg", caption: "Wisuda & Penghargaan", description: "Perayaan wisuda dan penghargaan bagi siswa-siswi berprestasi." },
  { id: "d5", image_url: "https://media.base44.com/images/public/6a01c08714b19d33b0818818/cb2077c0f_IMG_20260511_185002.jpg", caption: "Kegiatan Seni & Kreasi", description: "Mengembangkan kreativitas anak melalui kegiatan seni yang menyenangkan." },
  { id: "d6", image_url: "https://media.base44.com/images/public/6a01c08714b19d33b0818818/86b860cf9_IMG_20260511_185040.jpg", caption: "Wisata Air Bersama", description: "Kegiatan wisata edukatif yang memperkenalkan anak pada alam sekitarnya." },
  { id: "d7", image_url: "https://media.base44.com/images/public/6a01c08714b19d33b0818818/3c6fdd2a1_IMG_20260511_185203.jpg", caption: "Pembelajaran Agama", description: "Pendidikan agama yang ditanamkan sejak dini untuk membentuk akhlak mulia." },
];

const DEFAULT_NEWS = [
  { id: "n1", title: "Wisuda & Penghargaan Siswa 2026", description: "Acara wisuda dan penghargaan bagi siswa-siswi berprestasi PAUD Taman Belajar Sawah Baru tahun ajaran 2025/2026 berjalan dengan meriah dan penuh haru.", event_date: "2026-05-10" },
  { id: "n2", title: "Kegiatan Sholat Berjamaah Rutin", description: "Siswa-siswi PAUD Taman Belajar Sawah Baru rutin melaksanakan sholat berjamaah sebagai bagian dari pembentukan karakter islami sejak dini.", event_date: "2026-05-05" },
];

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export default function ActivityGallery() {
  const [photos, setPhotos] = useState(DEFAULT_GALLERY);
  const [news, setNews] = useState(DEFAULT_NEWS);
  const [selected, setSelected] = useState(null);
  const [activeTab, setActiveTab] = useState("galeri");

  useEffect(() => {
    base44.entities.GalleryPhoto.filter({ is_active: true }, "order").then((data) => {
      if (data.length > 0) setPhotos(data);
    }).catch(() => {});

    base44.entities.News.filter({ is_active: true }, "order").then((data) => {
      if (data.length > 0) setNews(data);
    }).catch(() => {});
  }, []);

  return (
    <section id="galeri" className="py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-sm font-semibold text-secondary uppercase tracking-widest mb-3">Galeri & Berita</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">Momen Berharga di Sekolah</h2>
          <p className="text-muted-foreground leading-relaxed">
            Dokumentasi kegiatan belajar dan bermain yang penuh makna di PAUD Taman Belajar Sawah Baru.
          </p>
        </motion.div>

        {/* Tab Switch */}
        <div className="flex justify-center mb-10">
          <div className="bg-card border border-border rounded-full p-1 flex gap-1">
            <button
              onClick={() => setActiveTab("galeri")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeTab === "galeri" ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"}`}
            >
              📸 Galeri Foto
            </button>
            <button
              onClick={() => setActiveTab("berita")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeTab === "berita" ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"}`}
            >
              📰 Berita Kegiatan
            </button>
          </div>
        </div>

        {/* GALERI TAB */}
        {activeTab === "galeri" && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {photos.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group cursor-pointer rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-shadow duration-300"
                onClick={() => setSelected(item)}
              >
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={item.image_url}
                    alt={item.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                {/* Caption + deskripsi di bawah foto */}
                <div className="p-3">
                  <p className="font-semibold text-sm text-foreground leading-tight mb-1">{item.caption}</p>
                  {item.description && (
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{item.description}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* BERITA TAB */}
        {activeTab === "berita" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                {item.image_url && (
                  <img src={item.image_url} alt={item.title} className="w-full h-40 object-cover" />
                )}
                <div className="p-5 space-y-3">
                  {item.event_date && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(item.event_date)}
                    </div>
                  )}
                  <h3 className="font-heading font-bold text-foreground leading-tight">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
            {news.length === 0 && (
              <div className="col-span-3 text-center py-16 text-muted-foreground">
                <p>Belum ada berita kegiatan.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button className="absolute top-4 right-4 text-white/70 hover:text-white p-2" onClick={() => setSelected(null)}>
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selected.image_url} alt={selected.caption} className="w-full rounded-2xl object-contain max-h-[70vh]" />
              <div className="mt-4 text-center">
                <p className="text-white font-semibold text-lg">{selected.caption}</p>
                {selected.description && (
                  <p className="text-white/70 text-sm mt-2 leading-relaxed">{selected.description}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
