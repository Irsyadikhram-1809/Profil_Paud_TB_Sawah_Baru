import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Gamepad2, BookOpen, Tv2, Shirt, FlaskConical, Music2, Star } from "lucide-react";
import { base44 } from "@/api/base44Client";

const ICONS = [Gamepad2, BookOpen, Tv2, Shirt, FlaskConical, Music2, Star];

const DEFAULT_FACILITIES = [
  { id: "d1", title: "Permainan Edukatif Dalam", description: "Tersedia berbagai permainan edukatif indoor yang merangsang kecerdasan dan kreativitas anak." },
  { id: "d2", title: "Perpustakaan Kecil", description: "Koleksi buku cerita, buku edukasi, dan majalah anak untuk menumbuhkan minat baca." },
  { id: "d3", title: "Proyektor Mini Nobar", description: "Fasilitas nonton bareng film edukasi dan dongeng interaktif menggunakan proyektor mini." },
  { id: "d4", title: "Kostum Tari Anak", description: "Lengkap dengan berbagai kostum tari tradisional untuk mendukung program tari anak." },
  { id: "d5", title: "Tempat Bermain Sains", description: "Area eksperimen sains sederhana yang aman dan menyenangkan untuk memupuk rasa ingin tahu." },
  { id: "d6", title: "Angklung Anak", description: "Alat musik angklung ukuran anak untuk mengenalkan budaya Sunda dan melatih koordinasi." },
];

export default function Facilities() {
  const [facilities, setFacilities] = useState(DEFAULT_FACILITIES);

  useEffect(() => {
    base44.entities.Facility.filter({ is_active: true }, "order").then((data) => {
      if (data.length > 0) setFacilities(data);
    }).catch(() => {});
  }, []);

  return (
    <section id="fasilitas" className="py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold text-secondary uppercase tracking-widest mb-3">Fasilitas Kami</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">Sarana Belajar yang Lengkap</h2>
          <p className="text-muted-foreground leading-relaxed">
            Kami menyediakan fasilitas pendukung yang lengkap untuk menciptakan lingkungan belajar yang menyenangkan dan berkualitas.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-card rounded-2xl p-6 border border-border hover:border-secondary/30 hover:shadow-lg hover:shadow-secondary/5 transition-all duration-300 flex gap-4 items-start"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/20 transition-colors">
                  <Icon className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-base text-foreground mb-1.5">{facility.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{facility.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}