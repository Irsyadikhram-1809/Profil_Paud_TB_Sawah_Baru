import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Label } from "@/ui/label";
import { Textarea } from "@/ui/textarea";
import { Loader2, Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

const EMPTY = { title: "", description: "", icon: "Star", order: 0, is_active: true };

export default function AdminFacilities() {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);

  useEffect(() => {
    base44.entities.Facility.list("order").then((data) => {
      setFacilities(data);
      setLoading(false);
    });
  }, []);

  const handleAdd = async () => {
    const created = await base44.entities.Facility.create({ ...EMPTY, order: facilities.length });
    setFacilities([...facilities, created]);
  };

  const handleChange = (id, field, value) => {
    setFacilities(facilities.map(f => f.id === id ? { ...f, [field]: value } : f));
  };

  const handleSave = async (facility) => {
    setSaving(facility.id);
    await base44.entities.Facility.update(facility.id, facility);
    setSaving(null);
    toast.success("Fasilitas disimpan!");
  };

  const handleDelete = async (id) => {
    await base44.entities.Facility.delete(id);
    setFacilities(facilities.filter(f => f.id !== id));
    toast.success("Fasilitas dihapus!");
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading font-bold text-lg text-foreground">Fasilitas</h2>
        <Button size="sm" onClick={handleAdd} className="gap-2"><Plus className="w-4 h-4" /> Tambah</Button>
      </div>
      {facilities.map((facility) => (
        <div key={facility.id} className="bg-card rounded-2xl border border-border p-5 space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label>Nama Fasilitas</Label>
              <Input value={facility.title} onChange={e => handleChange(facility.id, "title", e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>Urutan Tampil</Label>
              <Input type="number" value={facility.order} onChange={e => handleChange(facility.id, "order", Number(e.target.value))} />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <Label>Deskripsi</Label>
              <Textarea rows={2} value={facility.description} onChange={e => handleChange(facility.id, "description", e.target.value)} />
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" onClick={() => handleSave(facility)} disabled={saving === facility.id} className="gap-1.5">
              {saving === facility.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Simpan
            </Button>
            <Button size="sm" variant="destructive" onClick={() => handleDelete(facility.id)} className="gap-1.5">
              <Trash2 className="w-3.5 h-3.5" /> Hapus
            </Button>
          </div>
        </div>
      ))}
      {facilities.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">Belum ada fasilitas. Klik "Tambah" untuk menambahkan.</div>
      )}
    </div>
  );
}