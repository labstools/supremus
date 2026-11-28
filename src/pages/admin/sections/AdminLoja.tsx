import { useState, useEffect } from "react";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useStoreData, StoreConfig } from "@/context/StoreDataContext";
import { toast } from "sonner";
import { Loader2, Check } from "lucide-react";

const DAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function AdminLoja() {
  const { config } = useStoreData();
  const [form, setForm] = useState<StoreConfig>(config);
  const [original, setOriginal] = useState<StoreConfig>(config);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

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
      {/* Banner */}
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
          />
        </div>
        {/* Preview */}
        <div className="mt-3 overflow-hidden rounded-xl" style={{ height: 110 }}>
          <div
            className="bg-gradient-to-br from-purple-700 to-purple-500 rounded-b-[40px] overflow-hidden"
            style={{ transform: "scale(0.55)", transformOrigin: "top left", width: "182%", paddingTop: 24, paddingBottom: 40 }}
          >
            <div className="px-6 grid grid-cols-2 gap-6 items-center">
              <div>
                <h1 className="text-5xl font-extrabold leading-tight whitespace-nowrap">
                  <span style={{ color: form.bannerTitleColor || "#ffffff" }}>
                    {form.bannerTitle || <span className="text-white opacity-40">Título linha 1</span>}
                  </span><br />
                  <span style={{ color: form.bannerTitleHighlightColor || "#a3e635" }}>
                    {form.bannerTitleHighlight || <span className="text-white opacity-40">Título linha 2</span>}
                  </span>
                </h1>
                <p className="mt-4 text-base font-semibold leading-relaxed" style={{ color: form.bannerSubtitleColor || "#ffffffcc" }}>
                  {form.bannerSubtitle || <span className="text-white opacity-40">Subtítulo</span>}
                </p>
              </div>
              <div className="flex justify-end">
                <img src="/acai-banner.png" alt="" className="w-[380px] drop-shadow-xl translate-y-4" onError={(e) => (e.currentTarget.style.display = "none")} />
              </div>
            </div>
          </div>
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

function BannerField({ label, value, color, onChangeText, onChangeColor, placeholder }: {
  label: string; value: string; color: string;
  onChangeText: (v: string) => void; onChangeColor: (v: string) => void; placeholder?: string;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</label>
      <div className="mt-1 flex gap-2">
        <input
          value={value}
          onChange={(e) => onChangeText(e.target.value)}
          placeholder={placeholder}
          className="flex-1 border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <label className="relative flex items-center cursor-pointer" title="Cor do texto">
          <span
            className="w-9 h-9 rounded-lg border border-gray-300 dark:border-gray-600 shadow-sm flex-shrink-0"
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
