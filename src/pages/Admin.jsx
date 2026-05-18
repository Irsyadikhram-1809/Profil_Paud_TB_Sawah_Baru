import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/ui/tabs";
import { School, BookOpen, Building2, Image, Phone, ArrowLeft, Users, LogOut, KeyRound, Loader2, Newspaper, GraduationCap } from "lucide-react";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Label } from "@/ui/label";
import AdminProfile from "@/admin/AdminProfile";
import AdminPrograms from "@/admin/AdminPrograms";
import AdminFacilities from "@/admin/AdminFacilities";
import AdminGallery from "@/admin/AdminGallery";
import AdminContacts from "@/admin/AdminContacts";
import AdminUsers from "@/admin/AdminUsers";
import AdminNews from "@/admin/AdminNews";
import AdminTeachers from "@/admin/AdminTeachers";
import { useAuth } from "@/lib/AuthContext";

function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      // login() akan update user di AuthContext -> komponen re-render otomatis
    } catch (err) {
      setError(err.message || "Email atau password salah");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <div className="bg-card rounded-2xl shadow-xl border border-border w-full max-w-sm p-8 space-y-6">
        <div className="text-center space-y-3">
          <img
            src="https://media.base44.com/images/public/6a01c08714b19d33b0818818/0c45cbc6d_IMG-20260511-WA0049.jpg"
            alt="Logo"
            className="w-16 h-16 rounded-full object-cover mx-auto shadow"
          />
          <div>
            <h1 className="font-heading font-bold text-foreground text-lg">Panel Admin</h1>
            <p className="text-xs text-muted-foreground">PAUD Taman Belajar Sawah Baru</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan email admin"
              required
              autoFocus
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              required
            />
          </div>

          {error && (
            <p className="text-sm text-destructive bg-destructive/10 rounded-lg px-3 py-2 text-center">
              {error}
            </p>
          )}


          <Button type="submit" disabled={loading} className="w-full gap-2">
            {loading
              ? <Loader2 className="w-4 h-4 animate-spin" />
              : <KeyRound className="w-4 h-4" />}
            Masuk
          </Button>

          <Button
            type="button"
            variant="ghost"
            className="w-full text-muted-foreground"
            onClick={() => navigate("/")}
          >
            ← Kembali ke Beranda
          </Button>
        </form>
      </div>
    </div>
  );
}

export default function Admin() {
  const { user, isLoadingAuth, logout } = useAuth();
  const navigate = useNavigate();

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin" />
      </div>
    );
  }

  // Belum login atau bukan admin → tampilkan form login
  if (!user || user.role !== "admin") {
    return <LoginForm />;
  }

  // Sudah login sebagai admin → tampilkan panel
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex items-center gap-2.5 flex-1">
            <img
              src="https://media.base44.com/images/public/6a01c08714b19d33b0818818/0c45cbc6d_IMG-20260511-WA0049.jpg"
              alt="Logo"
              className="w-8 h-8 rounded-full object-cover"
            />
            <div>
              <p className="font-heading font-bold text-sm text-foreground leading-tight">Panel Admin</p>
              <p className="text-[11px] text-muted-foreground">PAUD Taman Belajar Sawah Baru</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            className="gap-2 text-muted-foreground hover:text-destructive"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline text-xs">Keluar</span>
          </Button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <Tabs defaultValue="profile">
          <TabsList className="grid grid-cols-4 sm:grid-cols-8 w-full mb-8 h-auto gap-1">
            <TabsTrigger value="profile" className="gap-1.5 text-xs sm:text-sm"><School className="w-3.5 h-3.5" /> Profil</TabsTrigger>
            <TabsTrigger value="programs" className="gap-1.5 text-xs sm:text-sm"><BookOpen className="w-3.5 h-3.5" /> Program</TabsTrigger>
            <TabsTrigger value="facilities" className="gap-1.5 text-xs sm:text-sm"><Building2 className="w-3.5 h-3.5" /> Fasilitas</TabsTrigger>
            <TabsTrigger value="gallery" className="gap-1.5 text-xs sm:text-sm"><Image className="w-3.5 h-3.5" /> Galeri</TabsTrigger>
            <TabsTrigger value="news" className="gap-1.5 text-xs sm:text-sm"><Newspaper className="w-3.5 h-3.5" /> Berita</TabsTrigger>
            <TabsTrigger value="teachers" className="gap-1.5 text-xs sm:text-sm"><GraduationCap className="w-3.5 h-3.5" /> Pendidik</TabsTrigger>
            <TabsTrigger value="contacts" className="gap-1.5 text-xs sm:text-sm"><Phone className="w-3.5 h-3.5" /> Kontak</TabsTrigger>
            <TabsTrigger value="users" className="gap-1.5 text-xs sm:text-sm"><Users className="w-3.5 h-3.5" /> Pengguna</TabsTrigger>
          </TabsList>

          <TabsContent value="profile"><AdminProfile /></TabsContent>
          <TabsContent value="programs"><AdminPrograms /></TabsContent>
          <TabsContent value="facilities"><AdminFacilities /></TabsContent>
          <TabsContent value="gallery"><AdminGallery /></TabsContent>
          <TabsContent value="news"><AdminNews /></TabsContent>
          <TabsContent value="teachers"><AdminTeachers /></TabsContent>
          <TabsContent value="contacts"><AdminContacts /></TabsContent>
          <TabsContent value="users"><AdminUsers /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
