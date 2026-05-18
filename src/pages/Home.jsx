import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import Navbar from "../landing/Navbar";
import HeroSection from "../landing/HeroSection";
import VisionMission from "../landing/VisionMission";
import Programs from "../landing/Programs";
import DeepLearning from "../landing/DeepLearning";
import OurTeam from "../landing/OurTeam";
import ActivityGallery from "../landing/ActivityGallery";
import Facilities from "../landing/Facilities";
import ContactFooter from "../landing/ContactFooter";

const DEFAULT_PROFILE = {
  school_name: "PAUD Taman Belajar Sawah Baru",
  tagline: "Menumbuhkan Masa Depan, Berakar pada Nilai",
  description: "PAUD Taman Belajar Sawah Baru hadir untuk memberikan pendidikan berkualitas dan terjangkau bagi anak-anak usia dini di Desa Laladon, Ciomas, Bogor.",
  founded_year: "2021",
  logo_url: "https://media.base44.com/images/public/6a01c08714b19d33b0818818/0c45cbc6d_IMG-20260511-WA0049.jpg",
  hero_image_url: "https://media.base44.com/images/public/6a01c08714b19d33b0818818/b9e9305bd_generated_d2bcb190.png",
  total_students: "200+",
  vision: "Menjadi lembaga PAUD yang unggul dalam membentuk generasi yang sehat, cerdas, dan berakhlak mulia.",
  mission: "Memberikan layanan pendidikan anak usia dini yang berkualitas\nMenumbuhkan karakter islami sejak dini\nMenciptakan lingkungan belajar yang menyenangkan\nMelibatkan orang tua dalam proses tumbuh kembang anak",
};

export default function Home() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(DEFAULT_PROFILE);

  useEffect(() => {
    base44.entities.SchoolProfile.list()
      .then((data) => {
        if (data && data.length > 0) {
          setProfile({ ...DEFAULT_PROFILE, ...data[0] });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => navigate("/admin")} profile={profile} />
      <HeroSection profile={profile} />
      <VisionMission profile={profile} />
      <Programs />
      <DeepLearning />
      <OurTeam />
      <ActivityGallery />
      <Facilities />
      <ContactFooter />
    </div>
  );
}
