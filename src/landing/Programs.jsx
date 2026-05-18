import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { base44 } from "@/api/base44Client";

const DEFAULT_PROGRAMS = [
  { id: "d1", title: "English For Kids", description: "Pengenalan bahasa Inggris dasar melalui lagu, permainan, dan percakapan sederhana.", color: "bg-blue-50 text-blue-600 border-blue-100", iconBg: "bg-blue-100" },
  { id: "d2", title: "Mathematics Basic", description: "Konsep berhitung, mengenal angka, dan logika dasar dengan cara yang menyenangkan.", color: "bg-amber-50 text-amber-600 border-amber-100", iconBg: "bg-amber-100" },
  { id: "d3", title: "Traditional Dancing", description: "Mengenal dan mempraktikkan tarian tradisional untuk melestarikan budaya Indonesia.", color: "bg-rose-50 text-rose-600 border-rose-100", iconBg: "bg-rose-100" },
  { id: "d4", title: "School Literacy", description: "Program literasi untuk menumbuhkan minat baca dan kemampuan bercerita anak.", color: "bg-emerald-50 text-emerald-600 border-emerald-100", iconBg: "bg-emerald-100" },
];

const COLORS = [
  "bg-blue-50 text-blue-600 border-blue-100",
  "bg-amber-50 text-amber-600 border-amber-100",
  "bg-rose-50 text-rose-600 border-rose-100",
  "bg-emerald-50 text-emerald-600 border-emerald-100",
  "bg-violet-50 text-violet-600 border-violet-100",
  "bg-orange-50 text-orange-600 border-orange-100",
];

const ICON_BGS = ["bg-blue-100", "bg-amber-100", "bg-rose-100", "bg-emerald-100", "bg-violet-100", "bg-orange-100"];

export default function Programs() {
  const [programs, setPrograms] = useState(DEFAULT_PROGRAMS);

  useEffect(() => {
    base44.entities.Program.filter({ is_active: true }, "order").then((data) => {
      if (data.length > 0) {
        setPrograms(data.map((p, i) => ({
          ...p,
          color: COLORS[i % COLORS.length],
          iconBg: ICON_BGS[i % ICON_BGS.length],
        })));
      }
    }).catch(() => {});
  }, []);

  return (
    <section id="program" className="py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold text-secondary uppercase tracking-widest mb-3">Program Unggulan</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">Kurikulum yang Menginspirasi</h2>
          <p className="text-muted-foreground leading-relaxed">
            Program unggulan yang dirancang untuk mengembangkan potensi anak secara holistik.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, i) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group rounded-2xl p-6 border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${program.color}`}
            >
              <div className={`w-14 h-14 rounded-2xl ${program.iconBg} flex items-center justify-center mb-5`}>
                <Star className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{program.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{program.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}