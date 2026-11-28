import { useRef, useState, useEffect } from "react";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { uploadImage } from "@/lib/cloudinary";
import { ImageCropModal } from "@/components/admin/ImageCropModal";
import { useStoreData, StoreConfig } from "@/context/StoreDataContext";
import { toast } from "sonner";
import { ImagePlus, Loader2, Check } from "lucide-react";

const DAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function AdminLoja() {
  const { config } = useStoreData();
  const [form, setForm] = useState<StoreConfig>(config);
  const [original, setOriginal] = useState<StoreConfig>(config);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingBanner, setUploadingBanner] = useState<"mobile" | null>(null);
  const [cropFile, setCropFile] = useState<File | null>(null);
  const [cropTarget, setCropTarget] = useState<"logo" | "mobile">("logo");
  const logoInputRef = useRef<HTMLInputElement>(null);
  const bannerMobileRef = useRef<HTMLInputElement>(null);

  const isDirty = JSON.stringify(form) !== JSON.stringify(original);

  useEffect(() => {
    if (!saving) {
      setForm(config);
      setOriginal(config);
    }
  }, [config]);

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
      const url = await uploadImage(file);
      const updated = { ...form, logoUrl: url };
      setForm(updated);
      await setDoc(doc(db, "config", "store"), updated);
      setOriginal(updated);
      toast.success("Logo atualizada!");
    } catch (e: any) {
      toast.error(e?.message ?? "Erro ao enviar logo");
    } finally {
      setUploadingLogo(false);
    }
  }

  async function uploadBannerImage(file: File, target: "mobile") {
    setUploadingBanner(target);
    try {
      const url = await uploadImage(file);
      const key = target === "desktop" ? "bannerImageUrl" : "bannerMobileUrl";
      const updated = { ...form, [key]: url };
      setForm(updated);
      await setDoc(doc(db, "config", "store"), updated);
      setOriginal(updated);
      toast.success("Imagem do banner atualizada!");
    } catch (e: any) {
      toast.error(e?.message ?? "Erro ao enviar imagem");
    } finally {
      setUploadingBanner(null);
    }
  }

  async function save() {
    setSaving(true);
    try {
      await setDoc(doc(db, "config", "store"), form);
      toast.success("Configurações salvas!");
      setOriginal(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {
      toast.error("Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Logo */}
      <div>
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Logo da loja</label>
        <div className="mt-2 flex items-center gap-3">
          <div
            className="w-16 h-16 rounded-xl border dark:border-gray-700 overflow-hidden bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0 cursor-pointer"
            onClick={() => logoInputRef.current?.click()}
          >
            {form.logoUrl ? (
              <img src={form.logoUrl} alt="Logo" className="w-full h-full object-contain p-1" />
            ) : (
              <ImagePlus className="w-5 h-5 text-gray-400" />
            )}
          </div>
          <button
            type="button"
            disabled={uploadingLogo}
            onClick={() => logoInputRef.current?.click()}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
              uploadingLogo
                ? "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
                : "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/40"
            }`}
          >
            {uploadingLogo ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImagePlus className="w-4 h-4" />}
            {uploadingLogo ? "Enviando..." : form.logoUrl ? "Trocar logo" : "Enviar logo"}
          </button>
          <input ref={logoInputRef} type="file" accept="image/*" className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) { setCropTarget("logo"); setCropFile(f); } e.target.value = ""; }} />
        </div>
      </div>

      {/* Banner */}
      <div>
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Imagem do banner</label>
        <div className="mt-2">
          <div className="flex flex-col gap-2">
            <div className="w-full h-24 rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-700 flex items-center justify-center cursor-pointer"
              onClick={() => bannerMobileRef.current?.click()}>
              {form.bannerMobileUrl
                ? <img src={form.bannerMobileUrl} alt="" className="w-full h-full object-cover" />
                : <ImagePlus className="w-6 h-6 text-gray-400" />}
            </div>
            <button type="button" disabled={uploadingBanner === "mobile"}
              onClick={() => bannerMobileRef.current?.click()}
              className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${uploadingBanner === "mobile" ? "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed" : "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 hover:bg-purple-100"}`}>
              {uploadingBanner === "mobile" ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImagePlus className="w-4 h-4" />}
              {uploadingBanner === "mobile" ? "Enviando..." : form.bannerMobileUrl ? "Trocar imagem" : "Enviar imagem"}
            </button>
            <input ref={bannerMobileRef} type="file" accept="image/*" className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) { setCropTarget("mobile"); setCropFile(f); } e.target.value = ""; }} />
          </div>
        </div>
      </div>

      {cropFile && (
        <ImageCropModal
          file={cropFile}
          circular={cropTarget === "logo"}
          onConfirm={async (cropped) => {
            const target = cropTarget;
            setCropFile(null);
            if (target === "logo") await uploadLogo(cropped);
            else await uploadBannerImage(cropped, "mobile");
          }}
          onCancel={() => setCropFile(null)}
        />
      )}

      {/* Paleta do banner desktop */}
      <div>
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Paleta do banner (desktop)</label>
        <div className="mt-2 flex items-center gap-3">
          <div
            className="flex-1 h-12 rounded-xl border dark:border-gray-700"
            style={{ background: `linear-gradient(135deg, ${form.bannerGradientFrom || "#7e22ce"}, ${form.bannerGradientTo || "#a855f7"})` }}
          />
          <label className="relative cursor-pointer" title="Cor inicial">
            <span className="w-9 h-9 rounded-lg border border-gray-300 dark:border-gray-600 shadow-sm block"
              style={{ backgroundColor: form.bannerGradientFrom || "#7e22ce" }} />
            <input type="color" value={form.bannerGradientFrom || "#7e22ce"}
              onChange={(e) => field("bannerGradientFrom", e.target.value)}
              className="absolute inset-0 opacity-0 w-full h-full cursor-pointer" />
          </label>
          <label className="relative cursor-pointer" title="Cor final">
            <span className="w-9 h-9 rounded-lg border border-gray-300 dark:border-gray-600 shadow-sm block"
              style={{ backgroundColor: form.bannerGradientTo || "#a855f7" }} />
            <input type="color" value={form.bannerGradientTo || "#a855f7"}
              onChange={(e) => field("bannerGradientTo", e.target.value)}
              className="absolute inset-0 opacity-0 w-full h-full cursor-pointer" />
          </label>
        </div>
      </div>

      {/* Banner — texto */}
      <div>
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Texto do banner</label>
        <div className="mt-2 space-y-3">
          <BannerField
            label="Título — linha 1"
            value={form.bannerTitle}
            color={form.bannerTitleColor}
            onChangeText={(v) => field("bannerTitle", v)}
            onChangeColor={(v) => field("bannerTitleColor", v)}
            placeholder="O sabor que você ama,"
          />
          <BannerField
            label="Título — linha 2"
            value={form.bannerTitleHighlight}
            color={form.bannerTitleHighlightColor}
            onChangeText={(v) => field("bannerTitleHighlight", v)}
            onChangeColor={(v) => field("bannerTitleHighlightColor", v)}
            placeholder="no conforto da sua casa!"
          />
          <BannerField
            label="Subtítulo"
            value={form.bannerSubtitle}
            color={form.bannerSubtitleColor}
            onChangeText={(v) => field("bannerSubtitle", v)}
            onChangeColor={(v) => field("bannerSubtitleColor", v)}
            placeholder="Açaí, sorvetes, milk-shakes e muito mais, pertinho de você."
            multiline
          />
        </div>
        {/* Preview */}
        <div className="mt-3 rounded-xl bg-gradient-to-br from-purple-700 to-purple-500 px-5 py-4">
          <p className="text-xl font-extrabold leading-tight" style={{ color: form.bannerTitleColor }}>
            {form.bannerTitle || <span className="opacity-40 text-white">Título linha 1</span>}
          </p>
          <p className="text-xl font-extrabold leading-tight" style={{ color: form.bannerTitleHighlightColor }}>
            {form.bannerTitleHighlight || <span className="opacity-40 text-white">Título linha 2</span>}
          </p>
          <p className="mt-2 text-xs font-semibold leading-relaxed" style={{ color: form.bannerSubtitleColor, whiteSpace: "pre-line" }}>
            {form.bannerSubtitle || <span className="opacity-40 text-white">Subtítulo</span>}
          </p>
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
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Horário de funcionamento</label>
        <div className="flex flex-wrap items-center gap-3 mt-2">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">Abre às</span>
            <input
              type="text"
              value={form.hours.open}
              onChange={(e) => {
                const v = e.target.value.replace(/[^0-9:]/g, "").slice(0, 5);
                setForm((p) => ({ ...p, hours: { ...p.hours, open: v } }));
              }}
              placeholder="HH:MM"
              maxLength={5}
              className="border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400 w-20 text-center font-mono"
            />
          </div>
          <span className="text-gray-400">→</span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">Fecha às</span>
            <input
              type="text"
              value={form.hours.close}
              onChange={(e) => {
                const v = e.target.value.replace(/[^0-9:]/g, "").slice(0, 5);
                setForm((p) => ({ ...p, hours: { ...p.hours, close: v } }));
              }}
              placeholder="HH:MM"
              maxLength={5}
              className="border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400 w-20 text-center font-mono"
            />
          </div>
        </div>
      </div>

      {/* Dias */}
      <div>
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Dias de funcionamento</label>
        <div className="flex gap-2 mt-2 flex-wrap">
          {DAYS.map((name, i) => (
            <button
              key={i}
              onClick={() => toggleDay(i)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
                form.workingDays.includes(i)
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* Google Maps Embed */}
      <div>
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">URL do Google Maps (embed)</label>
        <textarea
          value={form.googleMapsEmbed}
          onChange={(e) => field("googleMapsEmbed", e.target.value)}
          rows={3}
          className="mt-1 w-full border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none"
          placeholder="https://www.google.com/maps/embed?..."
        />
      </div>

      {/* Copyright */}
      <Field label="Texto de copyright" value={form.copyright} onChange={(v) => field("copyright", v)} />

      <button
        onClick={save}
        disabled={saving || saved || !isDirty}
        className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition ${
          saved
            ? "bg-green-500 text-white"
            : isDirty
            ? "bg-purple-600 text-white hover:bg-purple-700"
            : "bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed"
        }`}
      >
        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <Check className="w-4 h-4" /> : null}
        {saving ? "Salvando..." : saved ? "Salvo!" : isDirty ? "Salvar alterações" : "Sem alterações"}
      </button>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
      />
    </div>
  );
}

function BannerField({ label, value, color, onChangeText, onChangeColor, placeholder, multiline }: {
  label: string; value: string; color: string;
  onChangeText: (v: string) => void; onChangeColor: (v: string) => void;
  placeholder?: string; multiline?: boolean;
}) {
  const inputClass = "min-w-0 flex-1 border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400";
  return (
    <div>
      <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</label>
      <div className="mt-1 flex gap-2 items-start">
        {multiline ? (
          <textarea
            value={value}
            onChange={(e) => onChangeText(e.target.value)}
            placeholder={placeholder}
            rows={2}
            className={`${inputClass} resize-none`}
          />
        ) : (
          <input
            value={value}
            onChange={(e) => onChangeText(e.target.value)}
            placeholder={placeholder}
            className={inputClass}
          />
        )}
        <label className="relative flex-shrink-0 flex items-center cursor-pointer mt-0.5" title="Cor do texto">
          <span
            className="w-9 h-9 rounded-lg border border-gray-300 dark:border-gray-600 shadow-sm block"
            style={{ backgroundColor: color }}
          />
          <input
            type="color"
            value={color}
            onChange={(e) => onChangeColor(e.target.value)}
            className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
          />
        </label>
      </div>
    </div>
  );
}
