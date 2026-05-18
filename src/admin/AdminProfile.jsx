import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Label } from "@/ui/label";
import { Textarea } from "@/ui/textarea";
import { Save, Loader2, Upload, Link, X } from "lucide-react";
import { toast } from "sonner";

const DEFAULT = {
  school_name: "PAUD Taman Belajar Sawah Baru",
  tagline: "Menumbuhkan Masa Depan, Berakar pada Nilai",
  description: "PAUD Taman Belajar Sawah Baru hadir untuk memberikan pendidikan berkualitas dan terjangkau bagi anak-anak usia dini di Desa Laladon, Ciomas, Bogor.",
  founded_year: "2021",
  address: "Desa Laladon, Kec. Ciomas, Kab. Bogor, Jawa Barat",
  logo_url: "https://media.base44.com/images/public/6a01c08714b19d33b0818818/0c45cbc6d_IMG-20260511-WA0049.jpg",
  hero_image_url: "https://media.base44.com/images/public/6a01c08714b19d33b0818818/b9e9305bd_generated_d2bcb190.png",
  total_students: "200+",
  vision: "Menjadi lembaga PAUD yang unggul dalam membentuk generasi yang sehat, cerdas, dan berakhlak mulia.",
  mission: "Memberikan layanan pendidikan anak usia dini yang berkualitas\nMenumbuhkan karakter islami sejak dini\nMenciptakan lingkungan belajar yang menyenangkan\nMelibatkan orang tua dalam proses tumbuh kembang anak"
};

// Komponen upload gambar dengan preview + opsi URL manual
function ImageField({ label, value, onChange, aspectRatio = "landscape", hint }) {
  const fileRef = useRef();
  const [mode, setMode] = useState("url"); // "url" | "upload"
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      onChange(file_url);
      toast.success("Gambar berhasil diupload!");
    } catch {
      toast.error("Gagal upload gambar");
    }
    setUploading(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
  };

  const previewClass = aspectRatio === "square"
    ? "w-24 h-24 rounded-full object-cover border-4 border-card shadow"
    : "w-full h-40 object-cover rounded-xl";

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label>{label}</Label>
        <div className="flex gap-1 text-xs">
          <button
            type="button"
            onClick={() => setMode("url")}
            className={`px-2.5 py-1 rounded-full border transition-colors ${mode === "url" ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/40"}`}
          >
            <Link className="w-3 h-3 inline mr-1" />URL
          </button>
          <button
            type="button"
            onClick={() => setMode("upload")}
            className={`px-2.5 py-1 rounded-full border transition-colors ${mode === "upload" ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/40"}`}
          >
            <Upload className="w-3 h-3 inline mr-1" />Upload
          </button>
        </div>
      </div>

      {/* Preview gambar */}
      {value && (
        <div className={`relative ${aspectRatio === "square" ? "flex justify-start" : ""}`}>
          <img
            src={value}
            alt={label}
            className={previewClass}
            onError={(e) => { e.target.style.display = "none"; }}
          />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute top-1 right-1 bg-black/60 text-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-black/80"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Mode URL */}
      {mode === "url" && (
        <div className="space-y-1">
          <Input
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder="https://contoh.com/gambar.jpg"
          />
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        </div>
      )}

      {/* Mode Upload */}
      {mode === "upload" && (
        <div
          className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-primary/40 hover:bg-muted/30 transition-colors"
          onDragOver={e => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileRef.current.click()}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Loader2 className="w-7 h-7 animate-spin text-primary" />
              <p className="text-sm">Mengupload...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Upload className="w-7 h-7" />
              <p className="text-sm font-medium">Klik atau seret gambar ke sini</p>
              <p className="text-xs">PNG, JPG, WEBP — maks 5MB</p>
            </div>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={e => handleFile(e.target.files[0])}
          />
        </div>
      )}
    </div>
  );
}

export default function AdminProfile() {
  const [form, setForm] = useState(DEFAULT);
  const [recordId, setRecordId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    base44.entities.SchoolProfile.list().then((data) => {
      if (data.length > 0) {
        setForm({ ...DEFAULT, ...data[0] });
        setRecordId(data[0].id);
      }
      setLoading(false);
    });
  }, []);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = async () => {
    setSaving(true);
    if (recordId) {
      await base44.entities.SchoolProfile.update(recordId, form);
    } else {
      const created = await base44.entities.SchoolProfile.create(form);
      setRecordId(created.id);
    }
    setSaving(false);
    toast.success("Profil sekolah berhasil disimpan!");
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
      <h2 className="font-heading font-bold text-lg text-foreground">Profil Sekolah</h2>

      <div className="grid sm:grid-cols-2 gap-5">

        {/* Info dasar */}
        <div className="space-y-1.5">
          <Label>Nama Sekolah</Label>
          <Input value={form.school_name} onChange={e => set("school_name", e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Tahun Berdiri</Label>
          <Input value={form.founded_year} onChange={e => set("founded_year", e.target.value)} />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label>Tagline</Label>
          <Input value={form.tagline} onChange={e => set("tagline", e.target.value)} />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label>Deskripsi</Label>
          <Textarea rows={3} value={form.description} onChange={e => set("description", e.target.value)} />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label>Alamat</Label>
          <Input value={form.address} onChange={e => set("address", e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Jumlah Siswa</Label>
          <Input value={form.total_students} onChange={e => set("total_students", e.target.value)} />
        </div>

        {/* Logo sekolah */}
        <div className="sm:col-span-2 border border-border rounded-xl p-4 space-y-3 bg-muted/20">
          <ImageField
            label="Logo Sekolah"
            value={form.logo_url}
            onChange={v => set("logo_url", v)}
            aspectRatio="square"
            hint="Gunakan gambar persegi (kotak) untuk hasil terbaik"
          />
        </div>

        {/* Gambar Hero */}
        <div className="sm:col-span-2 border border-border rounded-xl p-4 space-y-3 bg-muted/20">
          <ImageField
            label="Gambar Hero (Banner Utama)"
            value={form.hero_image_url}
            onChange={v => set("hero_image_url", v)}
            aspectRatio="landscape"
            hint="Gunakan gambar landscape (horizontal) untuk hasil terbaik"
          />
        </div>

        {/* Visi Misi */}
        <div className="space-y-1.5 sm:col-span-2">
          <Label>Visi</Label>
          <Textarea rows={2} value={form.vision} onChange={e => set("vision", e.target.value)} />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label>Misi (satu baris = satu poin)</Label>
          <Textarea rows={4} value={form.mission} onChange={e => set("mission", e.target.value)} />
        </div>
      </div>

      <Button onClick={handleSave} disabled={saving} className="gap-2">
        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        Simpan Profil
      </Button>
    </div>
  );
}
