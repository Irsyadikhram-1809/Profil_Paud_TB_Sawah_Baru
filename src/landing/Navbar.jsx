import React, { useState, useEffect } from "react";
import { Menu, X, KeyRound } from "lucide-react";
import { Button } from "@/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Beranda",   href: "beranda"   },
  { label: "Visi & Misi", href: "visi-misi" },
  { label: "Program",   href: "program"   },
  { label: "Tim Kami",  href: "tim-kami"  },
  { label: "Galeri",    href: "galeri"    },
  { label: "Fasilitas", href: "fasilitas" },
  { label: "Kontak",    href: "kontak"    },
];

// Smooth scroll dengan offset untuk kompensasi navbar fixed
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const navbarHeight = 80; // tinggi navbar
  const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
  window.scrollTo({ top, behavior: "smooth" });
}

export default function Navbar({ onLoginClick, profile = {} }) {
  const {
    school_name = "PAUD Taman Belajar Sawah Baru",
    logo_url = "https://media.base44.com/images/public/6a01c08714b19d33b0818818/0c45cbc6d_IMG-20260511-WA0049.jpg",
  } = profile;

  // Pecah nama sekolah menjadi dua baris
  const nameParts = school_name.split(" ");
  const nameFirstLine = nameParts.slice(0, -1).join(" ");
  const nameLastWord = nameParts.slice(-1)[0];

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Tandai section mana yang sedang aktif
      const sectionIds = NAV_LINKS.map(l => l.href);
      let current = "beranda";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tutup menu mobile saat resize ke desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Cegah scroll body saat mobile menu terbuka
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    // Delay kecil agar menu tutup dulu sebelum scroll
    setTimeout(() => scrollToSection(id), 50);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-card/95 backdrop-blur-xl shadow-sm border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Logo */}
            <button
              onClick={() => handleNavClick("beranda")}
              className="flex items-center gap-2.5 group"
            >
              <img
                src={logo_url}
                alt={`Logo ${school_name}`}
                className="w-10 h-10 rounded-full object-cover flex-shrink-0 shadow"
              />
              <div className="hidden sm:block text-left">
                <p className="font-heading font-bold text-foreground text-sm leading-tight">
                  {nameFirstLine}
                </p>
                <p className="text-[11px] text-muted-foreground leading-tight">
                  {nameLastWord}
                </p>
              </div>
            </button>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-0.5">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeSection === link.href
                      ? "text-primary bg-primary/8 font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={onLoginClick}
                className="ml-2 text-muted-foreground hover:text-primary gap-1.5"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span className="text-xs">Guru</span>
              </Button>
            </div>

            {/* Mobile: Guru button + Hamburger */}
            <div className="md:hidden flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={onLoginClick}
                className="text-muted-foreground hover:text-primary gap-1 px-2"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span className="text-xs">Guru</span>
              </Button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen
                  ? <X className="w-5 h-5" />
                  : <Menu className="w-5 h-5" />
                }
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="fixed top-16 left-0 right-0 z-50 md:hidden bg-card border-b border-border shadow-xl"
            >
              <div className="px-4 py-3 space-y-1">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`w-full text-left px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                      activeSection === link.href
                        ? "text-primary bg-primary/8 font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
