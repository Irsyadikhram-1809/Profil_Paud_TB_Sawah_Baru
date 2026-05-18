import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Label } from "@/ui/label";
import { Loader2, Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

const EMPTY = { name: "", role: "", phone: "", whatsapp: "", order: 0, is_active: true };

export default function AdminContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);

  useEffect(() => {
    base44.entities.Contact.list("order").then((data) => {
      setContacts(data);
      setLoading(false);
    });
  }, []);

  const handleAdd = async () => {
    const created = await base44.entities.Contact.create({ ...EMPTY, order: contacts.length });
    setContacts([...contacts, created]);
  };

  const handleChange = (id, field, value) => {
    setContacts(contacts.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const handleSave = async (contact) => {
    setSaving(contact.id);
    await base44.entities.Contact.update(contact.id, contact);
    setSaving(null);
    toast.success("Kontak disimpan!");
  };

  const handleDelete = async (id) => {
    await base44.entities.Contact.delete(id);
    setContacts(contacts.filter(c => c.id !== id));
    toast.success("Kontak dihapus!");
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading font-bold text-lg text-foreground">Kontak</h2>
        <Button size="sm" onClick={handleAdd} className="gap-2"><Plus className="w-4 h-4" /> Tambah</Button>
      </div>
      {contacts.map((contact) => (
        <div key={contact.id} className="bg-card rounded-2xl border border-border p-5 space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label>Nama</Label>
              <Input value={contact.name} onChange={e => handleChange(contact.id, "name", e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>Jabatan</Label>
              <Input value={contact.role} onChange={e => handleChange(contact.id, "role", e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>No. HP (contoh: 0877-1126-0988)</Label>
              <Input value={contact.phone} onChange={e => handleChange(contact.id, "phone", e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>No. WA (format internasional: 628xx)</Label>
              <Input value={contact.whatsapp} onChange={e => handleChange(contact.id, "whatsapp", e.target.value)} />
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" onClick={() => handleSave(contact)} disabled={saving === contact.id} className="gap-1.5">
              {saving === contact.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Simpan
            </Button>
            <Button size="sm" variant="destructive" onClick={() => handleDelete(contact.id)} className="gap-1.5">
              <Trash2 className="w-3.5 h-3.5" /> Hapus
            </Button>
          </div>
        </div>
      ))}
      {contacts.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">Belum ada kontak. Klik "Tambah" untuk menambahkan.</div>
      )}
    </div>
  );
}