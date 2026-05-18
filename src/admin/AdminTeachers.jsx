import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Label } from "@/ui/label";
import { Textarea } from "@/ui/textarea";
import { Loader2, Plus, Trash2, Save, Upload, Users } from "lucide-react";
import { toast } from "sonner";

const EMPTY = { full_name: "", role: "Guru", jabatan: "Tenaga Pendidik", description: "Berdedikasi penuh dalam membimbing dan mendidik anak usia dini dengan metode yang menyenangkan.", photo_url: "", initial: "", is_active: true, order: 0 };

function TeacherCard({ teacher, onSave, onDelete, onUpload, uploading, saving }) {
  const fileRef = useRef();
  const [form, setForm] = useState({
    full_name: teacher.full_name || "",
    role: teacher.role || "",
    jabatan: teacher.jabatan || "",
    description: teacher.description || "",
    initial: teacher.initial || "",
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="bg-card rounded-2xl border border-border p-5 space-y-4">
      {/* Foto */}
      <div className="flex items-center gap-4">
        <div
          className="w-20 h-20 rounded-full overflow-hidden border-2 border-border bg-muted flex items-center justify-center cursor-pointer hover:border-primary/40 transition-colors flex-shrink-0"
          onClick={() => fileRef.current.click()}
        >
          {uploading ? (
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          ) : teacher.photo_url ? (
            <img src={teacher.photo_url} alt={form.full_name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-xl font-bold text-muted-foreground">{form.initial || "?"}</span>
          )}
        </div>
        <div>
          <Button size="sm" variant="outline" onClick={() => fileRef.current.click()} className="gap-2">
            <Upload className="w-3.5 h-3.5" /> Ganti Foto
          </Button>
          <p className="text-xs text-muted-foreground mt-1">Klik untuk upload foto</p>
        </div>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => { if (e.target.files[0]) onUpload(teacher.id, e.target.files[0]); }} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2 space-y-1">
          <Label>Nama Lengkap</Label>
          <Input value={form.full_name} onChange={e => set("full_name", e.target.value)} placeholder="Contoh: Nita Lokasari, S.Pd" />
        </div>
        <div className="space-y-1">
          <Label>Jabatan / Role</Label>
          <Input value={form.role} onChange={e => set("role", e.target.value)} placeholder="Contoh: Kepala Sekolah" />
        </div>
        <div className="space-y-1">
          <Label>Keterangan</Label>
          <Input value={form.jabatan} onChange={e => set("jabatan", e.target.value)} placeholder="Contoh: Pendidik Utama" />
        </div>
        <div className="space-y-1">
          <Label>Inisial (fallback foto)</Label>
          <Input value={form.initial} onChange={e => set("initial", e.target.value)} placeholder="Contoh: NL" maxLength={2} />
        </div>
      </div>

      <div className="space-y-1">
        <Label>Deskripsi</Label>
        <Textarea
          value={form.description}
          onChange={e => set("description", e.target.value)}
          placeholder="Ceritakan tentang guru ini..."
          rows={3}
        />
      </div>

      <div className="flex gap-2">
        <Button size="sm" onClick={() => onSave(teacher.id, form)} disabled={saving} className="gap-1.5">
          {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Simpan
        </Button>
        <Button size="sm" variant="destructive" onClick={() => onDelete(teacher.id)} className="gap-1.5">
          <Trash2 className="w-3.5 h-3.5" /> Hapus
        </Button>
      </div>
    </div>
  );
}

export default function AdminTeachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);
  const [uploading, setUploading] = useState(null);

  useEffect(() => {
    base44.entities.Teacher.list("order").then(data => {
      setTeachers(data);
      setLoading(false);
    });
  }, []);

  const handleAdd = async () => {
    const created = await base44.entities.Teacher.create({ ...EMPTY, order: teachers.length });
    setTeachers([...teachers, created]);
  };

  const handleUpload = async (id, file) => {
    setUploading(id);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    await base44.entities.Teacher.update(id, { photo_url: file_url });
    setTeachers(teachers.map(t => t.id === id ? { ...t, photo_url: file_url } : t));
    setUploading(null);
    toast.success("Foto berhasil diupload!");
  };

  const handleSave = async (id, form) => {
    setSaving(id);
    await base44.entities.Teacher.update(id, form);
    setTeachers(teachers.map(t => t.id === id ? { ...t, ...form } : t));
    setSaving(null);
    toast.success("Data tenaga pendidik disimpan!");
  };

  const handleDelete = async (id) => {
    await base44.entities.Teacher.delete(id);
    setTeachers(teachers.filter(t => t.id !== id));
    toast.success("Tenaga pendidik dihapus!");
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-bold text-lg text-foreground">Tenaga Pendidik</h2>
          <p className="text-xs text-muted-foreground">Kelola data guru dan tenaga kependidikan</p>
        </div>
        <Button size="sm" onClick={handleAdd} className="gap-2"><Plus className="w-4 h-4" /> Tambah Guru</Button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {teachers.map(teacher => (
          <TeacherCard
            key={teacher.id}
            teacher={teacher}
            onSave={handleSave}
            onDelete={handleDelete}
            onUpload={handleUpload}
            uploading={uploading === teacher.id}
            saving={saving === teacher.id}
          />
        ))}
      </div>

      {teachers.length === 0 && (
        <div className="text-center py-16 text-muted-foreground border-2 border-dashed border-border rounded-2xl">
          <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>Belum ada tenaga pendidik. Klik "Tambah Guru" untuk menambahkan.</p>
        </div>
      )}
    </div>
  );
}
