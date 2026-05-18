import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Label } from "@/ui/label";
import { Textarea } from "@/ui/textarea";
import { Loader2, Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

const EMPTY = { title: "", description: "", icon: "BookOpen", color: "bg-primary/10 text-primary", order: 0, is_active: true };

export default function AdminPrograms() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);

  useEffect(() => {
    base44.entities.Program.list("order").then((data) => {
      setPrograms(data);
      setLoading(false);
    });
  }, []);

  const handleAdd = async () => {
    const created = await base44.entities.Program.create({ ...EMPTY, order: programs.length });
    setPrograms([...programs, created]);
  };

  const handleChange = (id, field, value) => {
    setPrograms(programs.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleSave = async (program) => {
    setSaving(program.id);
    await base44.entities.Program.update(program.id, program);
    setSaving(null);
    toast.success("Program disimpan!");
  };

  const handleDelete = async (id) => {
    await base44.entities.Program.delete(id);
    setPrograms(programs.filter(p => p.id !== id));
    toast.success("Program dihapus!");
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading font-bold text-lg text-foreground">Program</h2>
        <Button size="sm" onClick={handleAdd} className="gap-2"><Plus className="w-4 h-4" /> Tambah</Button>
      </div>
      {programs.map((program) => (
        <div key={program.id} className="bg-card rounded-2xl border border-border p-5 space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label>Nama Program</Label>
              <Input value={program.title} onChange={e => handleChange(program.id, "title", e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>Urutan Tampil</Label>
              <Input type="number" value={program.order} onChange={e => handleChange(program.id, "order", Number(e.target.value))} />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <Label>Deskripsi</Label>
              <Textarea rows={2} value={program.description} onChange={e => handleChange(program.id, "description", e.target.value)} />
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" onClick={() => handleSave(program)} disabled={saving === program.id} className="gap-1.5">
              {saving === program.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Simpan
            </Button>
            <Button size="sm" variant="destructive" onClick={() => handleDelete(program.id)} className="gap-1.5">
              <Trash2 className="w-3.5 h-3.5" /> Hapus
            </Button>
          </div>
        </div>
      ))}
      {programs.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">Belum ada program. Klik "Tambah" untuk menambahkan.</div>
      )}
    </div>
  );
}