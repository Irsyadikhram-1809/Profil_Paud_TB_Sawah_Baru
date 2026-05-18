import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Label } from "@/ui/label";
import { Loader2, Plus, Trash2, Save, Upload, ImagePlus } from "lucide-react";
import { toast } from "sonner";

const EMPTY = { caption: "", image_url: "", order: 0, is_active: true };

function PhotoCard({ photo, onSave, onDelete, onUpload, uploading, saving }) {
  const fileRef = useRef();
  const [caption, setCaption] = useState(photo.caption || "");
  const [description, setDescription] = useState(photo.description || "");
  const [dragOver, setDragOver] = useState(false);

  const handleFileDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) onUpload(photo.id, file);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) onUpload(photo.id, file);
  };

  return (
    <div className="bg-card rounded-2xl border border-border p-4 space-y-3">
      {/* Drop Zone / Preview */}
      <div
        className={`relative w-full h-44 rounded-xl overflow-hidden border-2 border-dashed transition-colors cursor-pointer
          ${dragOver ? "border-primary bg-primary/5" : "border-border hover:border-primary/40 hover:bg-muted/30"}
          ${photo.image_url ? "border-transparent" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleFileDrop}
        onClick={() => fileRef.current.click()}
      >
        {photo.image_url ? (
          <>
            <img src={photo.image_url} alt={caption} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
              <div className="bg-white/90 rounded-xl px-3 py-2 flex items-center gap-2 text-sm font-medium text-foreground">
                <Upload className="w-4 h-4" /> Ganti Foto
              </div>
            </div>
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-muted-foreground">
            {uploading ? (
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            ) : (
              <>
                <ImagePlus className="w-8 h-8" />
                <p className="text-sm font-medium">Klik atau seret foto ke sini</p>
                <p className="text-xs">PNG, JPG, WEBP</p>
              </>
            )}
          </div>
        )}
        {uploading && photo.image_url && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-white" />
          </div>
        )}
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
      </div>

      {/* Caption */}
      <div className="space-y-1">
        <Label>Keterangan Foto</Label>
        <Input
          value={caption}
          onChange={e => setCaption(e.target.value)}
          placeholder="Contoh: Kegiatan Seni Anak"
        />
      </div>

      {/* Deskripsi */}
      <div className="space-y-1">
        <Label>Deskripsi</Label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Ceritakan lebih detail tentang foto ini..."
          rows={3}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Button
          size="sm"
          onClick={() => onSave(photo.id, caption, description)}
          disabled={saving}
          className="gap-1.5"
        >
          {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Simpan
        </Button>
        <Button size="sm" variant="destructive" onClick={() => onDelete(photo.id)} className="gap-1.5">
          <Trash2 className="w-3.5 h-3.5" /> Hapus
        </Button>
      </div>
    </div>
  );
}

export default function AdminGallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);
  const [uploading, setUploading] = useState(null);

  useEffect(() => {
    base44.entities.GalleryPhoto.list("order").then((data) => {
      setPhotos(data);
      setLoading(false);
    });
  }, []);

  const handleAdd = async () => {
    const created = await base44.entities.GalleryPhoto.create({ ...EMPTY, order: photos.length });
    setPhotos([...photos, created]);
  };

  const handleUpload = async (id, file) => {
    setUploading(id);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    const updated = photos.map(p => p.id === id ? { ...p, image_url: file_url } : p);
    setPhotos(updated);
    // Auto-save image_url
    await base44.entities.GalleryPhoto.update(id, { ...updated.find(p => p.id === id) });
    setUploading(null);
    toast.success("Foto berhasil diupload!");
  };

  const handleSave = async (id, caption, description) => {
    setSaving(id);
    const photo = photos.find(p => p.id === id);
    await base44.entities.GalleryPhoto.update(id, { ...photo, caption, description });
    setPhotos(photos.map(p => p.id === id ? { ...p, caption, description } : p));
    setSaving(null);
    toast.success("Foto disimpan!");
  };

  const handleDelete = async (id) => {
    await base44.entities.GalleryPhoto.delete(id);
    setPhotos(photos.filter(p => p.id !== id));
    toast.success("Foto dihapus!");
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-bold text-lg text-foreground">Galeri Foto</h2>
          <p className="text-xs text-muted-foreground">Klik atau seret foto ke area foto untuk upload</p>
        </div>
        <Button size="sm" onClick={handleAdd} className="gap-2"><Plus className="w-4 h-4" /> Tambah Foto</Button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {photos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            onSave={handleSave}
            onDelete={handleDelete}
            onUpload={handleUpload}
            uploading={uploading === photo.id}
            saving={saving === photo.id}
          />
        ))}
      </div>

      {photos.length === 0 && (
        <div className="text-center py-16 text-muted-foreground border-2 border-dashed border-border rounded-2xl">
          <ImagePlus className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>Belum ada foto. Klik "Tambah Foto" untuk menambahkan.</p>
        </div>
      )}
    </div>
  );
}