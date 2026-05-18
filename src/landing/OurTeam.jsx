import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";
import { base44 } from "@/api/base44Client";

const ICON_MAP = { GraduationCap, BookOpen };
const COLORS = [
  { color: "from-primary/20 to-primary/5", iconColor: "text-primary", iconBg: "bg-primary/10", icon: "GraduationCap" },
  { color: "from-secondary/20 to-secondary/5", iconColor: "text-secondary", iconBg: "bg-secondary/10", icon: "BookOpen" },
];

const DEFAULT_TEACHERS = [
  { id: "t1", full_name: "Nita Lokasari, S.Pd", role: "Kepala Sekolah", jabatan: "Pendidik Utama", description: "Berdedikasi penuh dalam membimbing dan mendidik anak usia dini dengan metode yang menyenangkan dan penuh kasih sayang.", photo_url: "/nita_lokasari.jpg", initial: "NL", order: 0 },
  { id: "t2", full_name: "Andi Setiawan, SE", role: "Guru", jabatan: "Tenaga Kependidikan", description: "Berdedikasi penuh dalam membimbing dan mendidik anak usia dini dengan metode yang menyenangkan.", photo_url: "/andi_setiawan.jpg", initial: "AS", order: 1 },
];

export default function OurTeam() {
  const [teachers, setTeachers] = useState(DEFAULT_TEACHERS);

  useEffect(() => {
    base44.entities.Teacher.filter({ is_active: true }, "order").then((data) => {
      if (data.length > 0) setTeachers(data);
    }).catch(() => {});
  }, []);

  return (
    <section id="tim-kami" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-background to-muted/20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold text-secondary uppercase tracking-widest mb-3">Tim Kami</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">Tenaga Pendidik Berpengalaman</h2>
          <p className="text-muted-foreground leading-relaxed">
            Guru-guru kami yang berdedikasi siap mendampingi tumbuh kembang putra-putri Anda dengan penuh kasih dan profesionalisme.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-8 justify-center">
          {teachers.map((teacher, i) => {
            const style = COLORS[i % COLORS.length];
            const IconComp = ICON_MAP[style.icon];
            const initials = teacher.initial || teacher.full_name?.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

            return (
              <motion.div
                key={teacher.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group w-full max-w-sm"
              >
                <div className="relative h-full bg-card rounded-3xl border border-border overflow-hidden hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/8 transition-all duration-500">
                  <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${style.color.replace('/20', '').replace('/5', '/40')} opacity-60`} />

                  <div className="pt-10 pb-6 px-8 flex flex-col items-center text-center">
                    <div className="relative mb-5">
                      <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${style.color} scale-110 opacity-60 group-hover:scale-125 transition-transform duration-500`} />
                      <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-card shadow-xl">
                        <img
                          src={teacher.photo_url}
                          alt={teacher.full_name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = "none";
                            e.target.nextSibling.style.display = "flex";
                          }}
                        />
                        <div className={`absolute inset-0 ${style.iconBg} items-center justify-center`} style={{ display: "none" }}>
                          <span className={`text-3xl font-bold font-heading ${style.iconColor}`}>{initials}</span>
                        </div>
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-9 h-9 rounded-full ${style.iconBg} border-2 border-card flex items-center justify-center shadow-md`}>
                        <IconComp className={`w-4 h-4 ${style.iconColor}`} />
                      </div>
                    </div>

                    <h3 className="font-heading font-bold text-xl text-foreground mb-1 leading-tight">{teacher.full_name}</h3>
                    <p className={`text-sm font-semibold ${style.iconColor} mb-1`}>{teacher.role}</p>
                    <p className="text-xs text-muted-foreground">{teacher.jabatan}</p>
                  </div>

                  <div className="px-8 pb-8">
                    <div className={`rounded-2xl bg-gradient-to-br ${style.color} p-4 text-center`}>
                      <p className="text-xs text-muted-foreground leading-relaxed">{teacher.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
