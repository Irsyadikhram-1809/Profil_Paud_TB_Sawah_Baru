import React from "react";
import { motion } from "framer-motion";
import { Smile, Brain, Target } from "lucide-react";

const PILLARS = [
  {
    icon: Smile,
    title: "Joyful",
    desc: "Pembelajaran yang penuh kegembiraan agar anak antusias untuk belajar setiap hari.",
  },
  {
    icon: Brain,
    title: "Mindful",
    desc: "Mendorong kesadaran diri, fokus, dan kemampuan mengelola emosi sejak dini.",
  },
  {
    icon: Target,
    title: "Meaningful",
    desc: "Setiap aktivitas dirancang bermakna untuk perkembangan anak secara utuh.",
  },
];

export default function DeepLearning() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold text-secondary uppercase tracking-widest mb-3">
            Model Pembelajaran
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Deep Learning
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Pendekatan pembelajaran mendalam yang mengutamakan pengalaman
            langsung, keterlibatan aktif, dan makna dalam setiap proses belajar.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center"
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <pillar.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-xs mx-auto">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}