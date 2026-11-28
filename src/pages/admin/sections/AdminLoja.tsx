import { useState, useRef } from "react";
import { doc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import { useStoreData, StoreConfig } from "@/context/StoreDataContext";
import { toast } from "sonner";
import { Upload, Loader2 } from "lucide-react";

const DAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function AdminLoja() {
  const { config } = useStoreData();
  const [form, setForm] = useState<StoreConfig>(config);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const logoInputRef = useRef<HTMLInputElement>(null);

  function field(key: keyof StoreConfig, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function toggleDay(day: number) {
    setForm((prev) => ({
      ...prev,
      workingDays: prev.workingDays.includes(day)
        ? prev.workingDays.filter((d) => d !== day)
        : [...prev.workingDays, day].sort(),
    }));
  }

  async function uploadLogo(file: File) {
    setUploadingLogo(true);
    try {
      const storageRef = ref(storage, `store/logo.${file.name.split(".").pop()}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      setForm((prev) => ({ ...prev, logoUrl: url }));
      toast.success("Logo enviada!");
    } catch {
      toast.error("Erro ao enviar logo");
    } finally {
      setUploadingLogo(false);
    }
  }

  async function save() {
    setSaving(true);
    try {
      await setDoc(doc(db, "config", "store"), form);
      toast.success("Configurações salvas!");
    } catch {
      toast.error("Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Logo */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-700">Logo da loja</label>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-300 overflow-hidden flex items-center justify-center bg-gray-50">
            {form.logoUrl ? (
              <img src={form.logoUrl} alt="Logo" className="w-full h-full object-cover" />
            ) : (
              <span className="text-xs text-gray-400 text-center">Sem logo</span>
            )}
          </div>
          <button
            onClick={() => logoInputRef.current?.click()}
            disabled={uploadingLogo}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50"
          >
            {uploadingLogo ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            {uploadingLogo ? "Enviando..." : "Alterar logo"}
          </button>
          <input
            ref={logoInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && uploadLogo(e.target.files[0])}
          />
        </div>
      </div>

      {/* Nome */}
      <Field label="Nome da loja" value={form.name} onChange={(v) => field("name", v)} />

      {/* Contatos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="WhatsApp (com DDI)" value={form.whatsapp} onChange={(v) => field("whatsapp", v)} placeholder="5585912345678" />
        <Field label="Instagram" value={form.instagram} onChange={(v) => field("instagram", v)} placeholder="@opaacaipassare" />
        <Field label="Telefone (exibição)" value={form.phone} onChange={(v) => field("phone", v)} placeholder="(85) 9 1234-5678" />
      </div>

      {/* Endereço */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Endereço" value={form.address} onChange={(v) => field("address", v)} />
        <Field label="Cidade / Bairro" value={form.city} onChange={(v) => field("city", v)} />
      </div>

      {/* Horário */}
      <div>
        <label className="text-sm font-semibold text-gray-700">Horário de funcionamento</label>
        <div className="flex items-center gap-3 mt-2">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Abre às</span>
            <input
              type="time"
              value={form.hours.open}
              onChange={(e) => setForm((p) => ({ ...p, hours: { ...p.hours, open: e.target.value } }))}
              className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>
          <span className="text-gray-400">→</span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Fecha às</span>
            <input
              type="time"
              value={form.hours.close}
              onChange={(e) => setForm((p) => ({ ...p, hours: { ...p.hours, close: e.target.value } }))}
              className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>
        </div>
      </div>

      {/* Dias */}
      <div>
        <label className="text-sm font-semibold text-gray-700">Dias de funcionamento</label>
        <div className="flex gap-2 mt-2 flex-wrap">
          {DAYS.map((name, i) => (
            <button
              key={i}
              onClick={() => toggleDay(i)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
                form.workingDays.includes(i)
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* Google Maps Embed */}
      <div>
        <label className="text-sm font-semibold text-gray-700">URL do Google Maps (embed)</label>
        <textarea
          value={form.googleMapsEmbed}
          onChange={(e) => field("googleMapsEmbed", e.target.value)}
          rows={3}
          className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none"
          placeholder="https://www.google.com/maps/embed?..."
        />
      </div>

      {/* Copyright */}
      <Field label="Texto de copyright" value={form.copyright} onChange={(v) => field("copyright", v)} />

      <button
        onClick={save}
        disabled={saving}
        className="w-full flex items-center justify-center gap-2 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 disabled:opacity-50 transition"
      >
        {saving && <Loader2 className="w-4 h-4 animate-spin" />}
        {saving ? "Salvando..." : "Salvar configurações"}
      </button>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
      />
    </div>
  );
}
