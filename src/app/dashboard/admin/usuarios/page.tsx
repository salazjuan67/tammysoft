"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { Plus, Edit2, Mail, Loader2 } from "lucide-react";
import { DesktopOnlyTable, MobileCardList, MobileEntityCard } from "@/components/mobile/MobileEntityCard";

interface UsuarioSimple {
  id: string;
  email: string;
  nombre: string;
  telefono?: string | null;
  rol: string;
  activo: boolean;
  createdAt: string;
}

const ROL_LABELS: Record<string, string> = {
  ADMIN: "Administrador",
  OPERARIO: "Operario",
  PRODUCCION: "Producción y Pedidos",
  VENDEDOR: "Vendedor",
  CLIENTE: "Cliente",
};

const ROL_BADGE: Record<string, React.ReactNode> = {
  ADMIN: <Badge variant="default">Admin</Badge>,
  OPERARIO: <Badge variant="info">Operario</Badge>,
  PRODUCCION: <Badge variant="info">Producción</Badge>,
  VENDEDOR: <Badge variant="warning">Vendedor</Badge>,
  CLIENTE: <Badge variant="secondary">Cliente</Badge>,
};

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<UsuarioSimple[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editando, setEditando] = useState<UsuarioSimple | null>(null);

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [password, setPassword] = useState("");
  const [rol, setRol] = useState("VENDEDOR");
  const [saving, setSaving] = useState(false);
  const [enviandoMail, setEnviandoMail] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/usuarios");
    const json = await res.json();
    setUsuarios(json.data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  function abrirNuevo() {
    setEditando(null);
    setNombre(""); setEmail(""); setTelefono(""); setPassword(""); setRol("VENDEDOR");
    setShowForm(true);
  }

  function abrirEditar(u: UsuarioSimple) {
    setEditando(u);
    setNombre(u.nombre); setEmail(u.email); setTelefono(u.telefono ?? ""); setPassword(""); setRol(u.rol);
    setShowForm(true);
  }

  async function enviarMailRecuperacion(usuario: UsuarioSimple) {
    if (!confirm(`¿Enviar mail de recuperación de contraseña a ${usuario.email}?`)) return;
    setEnviandoMail(usuario.id);
    try {
      const res = await fetch(`/api/usuarios/${usuario.id}/reset-password`, { method: "POST" });
      const json = await res.json();
      if (res.ok) {
        toast({ title: "✅ Mail enviado", description: json.message });
      } else {
        toast({ title: "Error", description: json.error, variant: "destructive" });
      }
    } finally {
      setEnviandoMail(null);
    }
  }

  async function guardar() {
    if (!nombre || !email) { toast({ title: "Nombre y email son requeridos", variant: "destructive" }); return; }
    setSaving(true);
    try {
      const body: Record<string, unknown> = { nombre, email, telefono: telefono || null, rol, activo: true };
      if (password) body.password = password;
      const url = editando ? `/api/usuarios/${editando.id}` : "/api/usuarios";
      const method = editando ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = await res.json();
      if (res.ok) {
        toast({ title: editando ? "Usuario actualizado" : "Usuario creado" });
        setShowForm(false);
        cargar();
      } else {
        toast({ title: "Error", description: json.error, variant: "destructive" });
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Usuarios</h1>
        <Button className="min-h-11" onClick={abrirNuevo}><Plus className="h-4 w-4" /> Nuevo usuario</Button>
      </div>

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="py-12 text-center text-gray-500">Cargando...</div>
          ) : (
            <>
              <MobileCardList className="p-3">
                {usuarios.map((u) => (
                  <MobileEntityCard
                    key={`m-${u.id}`}
                    title={u.nombre}
                    badge={<Badge variant={u.activo ? "success" : "secondary"}>{u.activo ? "Activo" : "Inactivo"}</Badge>}
                    meta={
                      <>
                        <div>{u.email}</div>
                        {u.telefono && <div>{u.telefono}</div>}
                        <div>{ROL_LABELS[u.rol] ?? u.rol}</div>
                      </>
                    }
                    actions={
                      <>
                        <Button
                          variant="outline"
                          className="min-h-11"
                          onClick={() => enviarMailRecuperacion(u)}
                          disabled={enviandoMail === u.id || !u.activo}
                        >
                          {enviandoMail === u.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
                        </Button>
                        <Button variant="outline" className="min-h-11 flex-1" onClick={() => abrirEditar(u)}>
                          <Edit2 className="h-4 w-4" /> Editar
                        </Button>
                      </>
                    }
                  />
                ))}
              </MobileCardList>
              <DesktopOnlyTable>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-gray-50">
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Nombre</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Email</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Teléfono</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Rol</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Estado</th>
                      <th className="text-right px-4 py-3 font-medium text-gray-600">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usuarios.map((u) => (
                      <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-900">{u.nombre}</td>
                        <td className="px-4 py-3 text-gray-600">{u.email}</td>
                        <td className="px-4 py-3 text-gray-600">{u.telefono || "—"}</td>
                        <td className="px-4 py-3">{ROL_BADGE[u.rol] ?? u.rol}</td>
                        <td className="px-4 py-3">
                          <Badge variant={u.activo ? "success" : "secondary"}>{u.activo ? "Activo" : "Inactivo"}</Badge>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              title="Enviar mail de recuperación de contraseña"
                              onClick={() => enviarMailRecuperacion(u)}
                              disabled={enviandoMail === u.id || !u.activo}
                            >
                              {enviandoMail === u.id
                                ? <Loader2 className="h-4 w-4 animate-spin" />
                                : <Mail className="h-4 w-4 text-pink-500" />
                              }
                            </Button>
                            <Button variant="ghost" size="icon" title="Editar usuario" onClick={() => abrirEditar(u)}>
                              <Edit2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </DesktopOnlyTable>
            </>
          )}
        </CardContent>
      </Card>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editando ? "Editar usuario" : "Nuevo usuario"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Nombre *</Label>
              <Input value={nombre} onChange={(e) => setNombre(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Email *</Label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Teléfono</Label>
              <Input value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="11..." />
            </div>
            <div className="space-y-2">
              <Label>{editando ? "Nueva contraseña (dejar vacío para no cambiar)" : "Contraseña *"}</Label>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            <div className="space-y-2">
              <Label>Rol *</Label>
              <Select value={rol} onValueChange={setRol}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(ROL_LABELS).map(([key, label]) => (
                    <SelectItem key={key} value={key}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setShowForm(false)}>Cancelar</Button>
              <Button onClick={guardar} disabled={saving}>{saving ? "Guardando..." : "Guardar"}</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
