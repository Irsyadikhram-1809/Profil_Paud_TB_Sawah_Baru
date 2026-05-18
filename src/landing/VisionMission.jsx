import React from "react";
import { motion } from "framer-motion";
import { Heart, Activity, Sparkles, Users, Smile, Globe } from "lucide-react";

const ICONS = [Heart, Activity, Sparkles, Users, Smile, Globe];

const DEFAULT_MISSIONS = [
  { title: "Keimanan", desc: "Menanamkan nilai-nilai keagamaan dan ketakwaan sejak dini" },
  { title: "Kesehatan", desc: "Mendukung tumbuh kembang fisik yang sehat dan aktif" },
  { title: "Kreativitas", desc: "Mengembangkan daya cipta dan imajinasi anak" },
  { title: "Karakter", desc: "Membentuk akhlak mulia dan kepribadian yang kuat" },
  { title: "Belajar Menyenangkan", desc: "Menciptakan suasana belajar yang ceria dan bermakna" },
  { title: "Nilai Budaya", desc: "Mengenalkan kekayaan budaya dan kearifan lokal Indonesia" },
];

const DEFAULT_VISION = "Menjadi lembaga PAUD yang unggul dalam membentuk generasi yang sehat, cerdas, dan berakhlak mulia.";

export default function VisionMission({ profile = {} }) {
  const vision = profile.vision || DEFAULT_VISION;

  let missions = DEFAULT_MISSIONS;
  if (profile.mission) {
    const lines = profile.mission.split("\n").filter(l => l.trim());
    if (lines.length > 0) {
      missions = lines.map((line, i) => ({ title: `Misi ${i + 1}`, desc: line.trim() }));
    }
  }

  return (
    <section id="visi-misi" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold text-secondary uppercase tracking-widest mb-3">Visi & Misi Kami</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">Mendidik dengan Hati, Menumbuhkan dengan Cinta</h2>
          <p className="text-muted-foreground leading-relaxed font-medium italic">{vision}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {missions.map((mission, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{mission.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{mission.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}