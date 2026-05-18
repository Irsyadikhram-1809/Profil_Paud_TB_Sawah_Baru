import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, ArrowDown } from "lucide-react";
import { Button } from "@/ui/button";

export default function HeroSection({ profile = {} }) {
  const {
    school_name = "PAUD Taman Belajar Sawah Baru",
    tagline = "Menumbuhkan Masa Depan, Berakar pada Nilai",
    description = "PAUD Taman Belajar Sawah Baru hadir untuk memberikan pendidikan berkualitas dan terjangkau bagi anak-anak usia dini di Desa Laladon, Ciomas, Bogor.",
    founded_year = "2021",
    logo_url = "https://media.base44.com/images/public/6a01c08714b19d33b0818818/0c45cbc6d_IMG-20260511-WA0049.jpg",
    hero_image_url = "https://media.base44.com/images/public/6a01c08714b19d33b0818818/b9e9305bd_generated_d2bcb190.png",
    total_students = "200+",
  } = profile;

  // Pisahkan tagline menjadi dua bagian (sebelum & sesudah koma pertama)
  const taglineParts = tagline.split(",");
  const taglinePart1 = taglineParts[0]?.trim() || tagline;
  const taglinePart2 = taglineParts.slice(1).join(",").trim() || "";

  return (
    <section id="beranda" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 from-primary/5 via-background to-accent/5 bg-gradient-to-br" />
      
      {/* Decorative shapes */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1">
            
            <div className="flex items-center gap-4 mb-6">
              <img
                src={logo_url}
                alt={`Logo ${school_name}`}
                className="w-20 h-20 rounded-full object-cover shadow-lg border-4 border-primary/20" />
              
              <div>
                <p className="font-heading font-bold text-primary text-lg leading-tight">
                  {school_name}
                </p>
                <div className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  Berdiri sejak {founded_year}
                </div>
              </div>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              {taglinePart1}{taglinePart2 && ","}{" "}
              {taglinePart2 && (
                <>
                  <span className="text-primary">{taglinePart2.split(" ").slice(0, 2).join(" ")},</span>{" "}
                  {taglinePart2.split(" ").slice(2).join(" ")}
                </>
              )}
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
              {description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 gap-2 shadow-lg shadow-primary/20"
                asChild>
                
                <a
                  href="https://wa.me/6208771126098"
                  target="_blank"
                  rel="noopener noreferrer">
                  
                  <MessageCircle className="w-4 h-4" />
                  Hubungi via WhatsApp
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 gap-2"
                asChild>
                
                <a href="#program">
                  Lihat Program Kami
                  <ArrowDown className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2">
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-[2.5rem] rotate-3 scale-105" />
              <img
                src={hero_image_url}
                alt={`Anak-anak ${school_name} belajar bersama`}
                className="relative rounded-[2.5rem] w-full aspect-[4/3] object-cover shadow-2xl" />
              
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 sm:bottom-6 sm:-left-6 bg-card rounded-2xl shadow-xl p-4 border border-border">
                <p className="text-2xl font-heading font-bold text-primary">{total_students}</p>
                <p className="text-xs text-muted-foreground">Siswa Terdaftar</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}