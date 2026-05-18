import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Label } from "@/ui/label";
import { Textarea } from "@/ui/textarea";
import { Loader2, Plus, Trash2, Save, Newspaper } from "lucide-react";
import { toast } from "sonner";

const EMPTY = { title: "", description: "", event_date: "", image_url: "", is_active: true, order: 0 };

function NewsCard({ item, onSave, onDelete, saving }) {
  const [form, setForm] = useState({
    title: item.title || "",
    description: item.description || "",
    event_date: item.event_date || "",
    image_url: item.image_url || "",
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="bg-card rounded-2xl border border-border p-5 space-y-4">
      <div className="space-y-1">
        <Label>Judul Berita</Label>
        <Input value={form.title} onChange={e => set("title", e.target.value)} placeholder="Contoh: Kegiatan Sholat Berjamaah Rutin" />
      </div>
      <div className="space-y-1">
        <Label>Tanggal Kegiatan</Label>
        <Input type="date" value={form.event_date} onChange={e => set("event_date", e.target.value)} />
      </div>
      <div className="space-y-1">
        <Label>Deskripsi</Label>
        <Textarea
          value={form.description}
          onChange={e => set("description", e.target.value)}
          placeholder="Ceritakan kegiatan ini..."
          rows={4}
        />
      </div>
      <div className="space-y-1">
        <Label>URL Foto (opsional)</Label>
        <Input value={form.image_url} onChange={e => set("image_url", e.target.value)} placeholder="https://..." />
      </div>
      <div className="flex gap-2">
        <Button size="sm" onClick={() => onSave(item.id, form)} disabled={saving} className="gap-1.5">
          {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Simpan
        </Button>
        <Button size="sm" variant="destructive" onClick={() => onDelete(item.id)} className="gap-1.5">
          <Trash2 className="w-3.5 h-3.5" /> Hapus
        </Button>
      </div>
    </div>
  );
}

export default function AdminNews() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);

  useEffect(() => {
    base44.entities.News.list("order").then(data => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  const handleAdd = async () => {
    const created = await base44.entities.News.create({ ...EMPTY, order: items.length });
    setItems([...items, created]);
  };

  const handleSave = async (id, form) => {
    setSaving(id);
    const updated = await base44.entities.News.update(id, form);
    setItems(items.map(i => i.id === id ? { ...i, ...updated } : i));
    setSaving(null);
    toast.success("Berita disimpan!");
  };

  const handleDelete = async (id) => {
    await base44.entities.News.delete(id);
    setItems(items.filter(i => i.id !== id));
    toast.success("Berita dihapus!");
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-bold text-lg text-foreground">Berita Kegiatan</h2>
          <p className="text-xs text-muted-foreground">Kelola berita dan informasi kegiatan sekolah</p>
        </div>
        <Button size="sm" onClick={handleAdd} className="gap-2"><Plus className="w-4 h-4" /> Tambah Berita</Button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {items.map(item => (
          <NewsCard key={item.id} item={item} onSave={handleSave} onDelete={handleDelete} saving={saving === item.id} />
        ))}
      </div>

      {items.length === 0 && (
        <div className="text-center py-16 text-muted-foreground border-2 border-dashed border-border rounded-2xl">
          <Newspaper className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>Belum ada berita. Klik "Tambah Berita" untuk menambahkan.</p>
        </div>
      )}
    </div>
  );
}
