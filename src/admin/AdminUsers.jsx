import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Label } from "@/ui/label";
import { Badge } from "@/ui/badge";
import { Loader2, UserCog, Shield, User, Mail, Camera, X } from "lucide-react";
import { toast } from "sonner";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteName, setInviteName] = useState("");
  const [inviting, setInviting] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await base44.entities.User.list();
    setUsers(data);
    setLoading(false);
  };

  const handleToggleRole = async (user) => {
    const newRole = user.role === "admin" ? "user" : "admin";
    setUpdating(user.id);
    await base44.entities.User.update(user.id, { role: newRole });
    setUsers(users.map(u => u.id === user.id ? { ...u, role: newRole } : u));
    setUpdating(null);
    toast.success(`Role ${user.full_name || user.email} diubah menjadi "${newRole}"`);
  };

  const handleInvite = async (role = "user") => {
    if (!inviteEmail.trim()) return;
    setInviting(true);
    await base44.users.inviteUser(inviteEmail.trim(), role, inviteName.trim());
    toast.success(`Pengguna ${inviteEmail} berhasil ditambahkan`);
    setInviteEmail("");
    setInviteName("");
    setInviting(false);
    loadUsers();
  };

  const startEdit = (user) => {
    setEditingUser(user.id);
    setEditForm({ full_name: user.full_name || "", jabatan: user.jabatan || "", photo_url: user.photo_url || "" });
  };

  const handlePhotoUpload = async (file) => {
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const result = await base44.integrations.Core.UploadFile({ file });
      setEditForm(f => ({ ...f, photo_url: result.file_url }));
    } catch {
      toast.error("Gagal upload foto");
    }
    setUploadingPhoto(false);
  };

  const saveEdit = async (userId) => {
    setUpdating(userId);
    await base44.entities.User.update(userId, editForm);
    setUsers(users.map(u => u.id === userId ? { ...u, ...editForm } : u));
    setEditingUser(null);
    setUpdating(null);
    toast.success("Data pengguna berhasil disimpan!");
  };

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /></div>;

  const admins = users.filter(u => u.role === "admin");
  const regularUsers = users.filter(u => u.role !== "admin");

  const UserCard = ({ user }) => (
    <div key={user.id} className={`bg-card rounded-xl border px-4 py-3 space-y-3 ${user.role === "admin" ? "border-primary/20 bg-primary/5" : "border-border"}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {/* Foto */}
          <div className="w-11 h-11 rounded-full overflow-hidden flex-shrink-0 border-2 border-border bg-muted flex items-center justify-center">
            {user.photo_url ? (
              <img src={user.photo_url} alt={user.full_name} className="w-full h-full object-cover" />
            ) : (
              user.role === "admin"
                ? <Shield className="w-5 h-5 text-primary" />
                : <User className="w-5 h-5 text-muted-foreground" />
            )}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-sm text-foreground truncate">{user.full_name || "—"}</p>
            {user.jabatan && <p className="text-xs text-primary font-medium">{user.jabatan}</p>}
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <Badge className={user.role === "admin" ? "bg-primary/10 text-primary border-primary/20 text-xs" : "text-xs"} variant={user.role === "admin" ? "default" : "outline"}>
            {user.role === "admin" ? "Admin" : "Guru"}
          </Badge>
          <Button size="sm" variant="ghost" onClick={() => startEdit(user)} className="text-xs h-7 px-2">Edit</Button>
          <Button size="sm" variant="outline" onClick={() => handleToggleRole(user)} disabled={updating === user.id} className="text-xs h-7 px-2">
            {updating === user.id ? <Loader2 className="w-3 h-3 animate-spin" /> : user.role === "admin" ? "Jadikan Guru" : "Jadikan Admin"}
          </Button>
        </div>
      </div>

      {/* Edit Form */}
      {editingUser === user.id && (
        <div className="border-t border-border pt-3 space-y-3">
          <div className="flex items-center gap-3">
            {/* Preview foto */}
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-border bg-muted flex items-center justify-center flex-shrink-0">
              {editForm.photo_url
                ? <img src={editForm.photo_url} alt="preview" className="w-full h-full object-cover" />
                : <User className="w-6 h-6 text-muted-foreground" />
              }
            </div>
            <div className="space-y-1">
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden"
                onChange={e => e.target.files[0] && handlePhotoUpload(e.target.files[0])} />
              <Button size="sm" variant="outline" onClick={() => fileInputRef.current?.click()} disabled={uploadingPhoto} className="gap-1.5 text-xs">
                {uploadingPhoto ? <Loader2 className="w-3 h-3 animate-spin" /> : <Camera className="w-3 h-3" />}
                {uploadingPhoto ? "Mengupload..." : "Ganti Foto"}
              </Button>
              {editForm.photo_url && (
                <Button size="sm" variant="ghost" onClick={() => setEditForm(f => ({ ...f, photo_url: "" }))} className="gap-1 text-xs text-muted-foreground">
                  <X className="w-3 h-3" /> Hapus Foto
                </Button>
              )}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs">Nama Lengkap</Label>
              <Input value={editForm.full_name} onChange={e => setEditForm(f => ({ ...f, full_name: e.target.value }))} className="h-8 text-sm" />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Jabatan</Label>
              <Input value={editForm.jabatan} onChange={e => setEditForm(f => ({ ...f, jabatan: e.target.value }))} placeholder="Kepala Sekolah, Guru, dll" className="h-8 text-sm" />
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" onClick={() => saveEdit(user.id)} disabled={updating === user.id} className="gap-1.5">
              {updating === user.id ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
              Simpan
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setEditingUser(null)}>Batal</Button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading font-bold text-lg text-foreground">Kelola Pengguna & Admin</h2>
        <p className="text-sm text-muted-foreground">Tambah, edit foto & jabatan, atau ubah role pengguna.</p>
      </div>

      {/* Invite Form */}
      <div className="bg-card rounded-2xl border border-border p-5 space-y-3">
        <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
          <Mail className="w-4 h-4 text-primary" /> Tambah Pengguna Baru
        </h3>
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs">Nama Lengkap</Label>
            <Input placeholder="Nama Lengkap" value={inviteName} onChange={e => setInviteName(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Email</Label>
            <Input type="email" placeholder="contoh@email.com" value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} onKeyDown={e => e.key === "Enter" && handleInvite("user")} />
          </div>
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => handleInvite("user")} disabled={inviting || !inviteEmail.trim()} className="gap-1.5">
            {inviting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <User className="w-3.5 h-3.5" />}
            Tambah sebagai Guru
          </Button>
          <Button size="sm" variant="outline" onClick={() => handleInvite("admin")} disabled={inviting || !inviteEmail.trim()} className="gap-1.5 border-primary/30 text-primary hover:bg-primary/5">
            {inviting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Shield className="w-3.5 h-3.5" />}
            Tambah sebagai Admin
          </Button>
        </div>
      </div>

      {/* Admins */}
      <div className="space-y-2">
        <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
          <Shield className="w-4 h-4 text-primary" /> Admin ({admins.length})
        </h3>
        {admins.map(user => <UserCard key={user.id} user={user} />)}
      </div>

      {/* Regular Users */}
      <div className="space-y-2">
        <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
          <UserCog className="w-4 h-4 text-muted-foreground" /> Guru / Pengguna ({regularUsers.length})
        </h3>
        {regularUsers.map(user => <UserCard key={user.id} user={user} />)}
        {regularUsers.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">Belum ada guru terdaftar.</p>
        )}
      </div>
    </div>
  );
}
