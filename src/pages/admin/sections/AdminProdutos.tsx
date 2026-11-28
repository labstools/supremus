import { useState, useRef } from "react";
import { collection, doc, setDoc, deleteDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import { useStoreData } from "@/context/StoreDataContext";
import { Product } from "@/data/products";
import { toast } from "sonner";
import { Pencil, Trash2, Plus, X, Upload, Loader2, ChevronDown, ChevronUp } from "lucide-react";

interface ProductForm {
  id: string;
  name: string;
  category: string;
  size: string;
  price: string;
  description: string;
  imageUrl: string;
  adicionais: string;
  sabores: string;
  coberturas: string;
  regrasAdicionaisMin: string;
  regrasAdicionaisMax: string;
  regrasSaboresMin: string;
  regrasSaboresMax: string;
  order: string;
}

function productToForm(p: Product & { order?: number }, index: number): ProductForm {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    size: p.size,
    price: String(p.price),
    description: p.description ?? "",
    imageUrl: (p as any).imageUrl ?? "",
    adicionais: (p.adicionais ?? []).join("\n"),
    sabores: (p.sabores ?? []).join("\n"),
    coberturas: (p.coberturas ?? []).join("\n"),
    regrasAdicionaisMin: String(p.regras?.adicionais?.min ?? ""),
    regrasAdicionaisMax: String(p.regras?.adicionais?.max ?? ""),
    regrasSaboresMin: String(p.regras?.sabores?.min ?? ""),
    regrasSaboresMax: String(p.regras?.sabores?.max ?? ""),
    order: String((p as any).order ?? index),
  };
}

function formToFirestore(f: ProductForm) {
  const lines = (s: string) => s.split("\n").map((l) => l.trim()).filter(Boolean);
  return {
    name: f.name,
    category: f.category,
    size: f.size,
    price: parseFloat(f.price) || 0,
    description: f.description,
    imageUrl: f.imageUrl,
    adicionais: lines(f.adicionais),
    sabores: lines(f.sabores),
    coberturas: lines(f.coberturas),
    regras: {
      ...(f.regrasAdicionaisMin || f.regrasAdicionaisMax
        ? { adicionais: { min: parseInt(f.regrasAdicionaisMin) || 0, max: parseInt(f.regrasAdicionaisMax) || 99 } }
        : {}),
      ...(f.regrasSaboresMin || f.regrasSaboresMax
        ? { sabores: { min: parseInt(f.regrasSaboresMin) || 0, max: parseInt(f.regrasSaboresMax) || 99 } }
        : {}),
    },
    order: parseInt(f.order) || 0,
  };
}

const emptyForm: ProductForm = {
  id: "",
  name: "",
  category: "",
  size: "",
  price: "",
  description: "",
  imageUrl: "",
  adicionais: "",
  sabores: "",
  coberturas: "",
  regrasAdicionaisMin: "",
  regrasAdicionaisMax: "",
  regrasSaboresMin: "",
  regrasSaboresMax: "",
  order: "0",
};

export function AdminProdutos() {
  const { products, categories } = useStoreData();
  const [editingForm, setEditingForm] = useState<ProductForm | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const imgInputRef = useRef<HTMLInputElement>(null);

  function openEdit(product: Product, index: number) {
    setIsNew(false);
    setEditingForm(productToForm(product, index));
    setShowAdvanced(false);
  }

  function openNew() {
    setIsNew(true);
    setEditingForm({ ...emptyForm, order: String(products.length) });
    setShowAdvanced(false);
  }

  async function uploadImage(file: File) {
    if (!editingForm) return;
    setUploadingImg(true);
    try {
      const id = editingForm.id || `new-${Date.now()}`;
      const storageRef = ref(storage, `products/${id}/image.${file.name.split(".").pop()}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      setEditingForm((p) => p && ({ ...p, imageUrl: url }));
      toast.success("Foto enviada!");
    } catch {
      toast.error("Erro ao enviar foto");
    } finally {
      setUploadingImg(false);
    }
  }

  async function save() {
    if (!editingForm) return;
    if (!editingForm.name.trim() || !editingForm.category) {
      toast.error("Nome e categoria são obrigatórios");
      return;
    }
    setSaving(true);
    try {
      const id = isNew
        ? (editingForm.id.trim() || editingForm.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""))
        : editingForm.id;
      await setDoc(doc(db, "products", id), formToFirestore(editingForm));
      toast.success(isNew ? "Produto criado!" : "Produto salvo!");
      setEditingForm(null);
    } catch {
      toast.error("Erro ao salvar produto");
    } finally {
      setSaving(false);
    }
  }

  async function deleteProduct(id: string, name: string) {
    if (!confirm(`Remover "${name}"?`)) return;
    setDeletingId(id);
    try {
      await deleteDoc(doc(db, "products", id));
      toast.success("Produto removido");
    } catch {
      toast.error("Erro ao remover produto");
    } finally {
      setDeletingId(null);
    }
  }

  // Modal de edição
  if (editingForm) {
    return (
      <div>
        {/* Header do form */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-gray-800 text-lg">
            {isNew ? "Novo produto" : "Editar produto"}
          </h3>
          <button onClick={() => setEditingForm(null)} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Foto */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-300 overflow-hidden flex items-center justify-center bg-gray-50 shrink-0">
              {editingForm.imageUrl ? (
                <img src={editingForm.imageUrl} alt="" className="w-full h-full object-cover" />
              ) : (
                <span className="text-xs text-gray-400 text-center px-1">Sem foto</span>
              )}
            </div>
            <button
              onClick={() => imgInputRef.current?.click()}
              disabled={uploadingImg}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50"
            >
              {uploadingImg ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              {uploadingImg ? "Enviando..." : "Alterar foto"}
            </button>
            <input ref={imgInputRef} type="file" accept="image/*" className="hidden"
              onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0])} />
          </div>

          {/* Dados básicos */}
          <FormField label="Nome *" value={editingForm.name}
            onChange={(v) => setEditingForm((p) => p && ({ ...p, name: v }))} />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-700">Categoria *</label>
              <select
                value={editingForm.category}
                onChange={(e) => setEditingForm((p) => p && ({ ...p, category: e.target.value }))}
                className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
              >
                <option value="">Selecione...</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <FormField label="Tamanho" value={editingForm.size}
              onChange={(v) => setEditingForm((p) => p && ({ ...p, size: v }))} placeholder="300ml, 500g..." />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Preço (R$) *" value={editingForm.price} type="number"
              onChange={(v) => setEditingForm((p) => p && ({ ...p, price: v }))} placeholder="0.00" />
            <FormField label="Ordem de exibição" value={editingForm.order} type="number"
              onChange={(v) => setEditingForm((p) => p && ({ ...p, order: v }))} />
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700">Descrição</label>
            <textarea value={editingForm.description}
              onChange={(e) => setEditingForm((p) => p && ({ ...p, description: e.target.value }))}
              rows={2} className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none" />
          </div>

          {/* Avançado */}
          <button onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2 text-sm text-purple-600 font-medium">
            {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            {showAdvanced ? "Ocultar" : "Mostrar"} adicionais, sabores e coberturas
          </button>

          {showAdvanced && (
            <div className="space-y-4 border-t pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    Adicionais (1 por linha)
                  </label>
                  <textarea value={editingForm.adicionais}
                    onChange={(e) => setEditingForm((p) => p && ({ ...p, adicionais: e.target.value }))}
                    rows={6} className="mt-1 w-full border rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none font-mono" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    Sabores (1 por linha)
                  </label>
                  <textarea value={editingForm.sabores}
                    onChange={(e) => setEditingForm((p) => p && ({ ...p, sabores: e.target.value }))}
                    rows={6} className="mt-1 w-full border rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none font-mono" />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">Coberturas (1 por linha)</label>
                <textarea value={editingForm.coberturas}
                  onChange={(e) => setEditingForm((p) => p && ({ ...p, coberturas: e.target.value }))}
                  rows={4} className="mt-1 w-full border rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none font-mono" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700">Adicionais (min / máx)</label>
                  <div className="flex gap-2 mt-1">
                    <input value={editingForm.regrasAdicionaisMin} type="number" placeholder="min"
                      onChange={(e) => setEditingForm((p) => p && ({ ...p, regrasAdicionaisMin: e.target.value }))}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
                    <input value={editingForm.regrasAdicionaisMax} type="number" placeholder="máx"
                      onChange={(e) => setEditingForm((p) => p && ({ ...p, regrasAdicionaisMax: e.target.value }))}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700">Sabores (min / máx)</label>
                  <div className="flex gap-2 mt-1">
                    <input value={editingForm.regrasSaboresMin} type="number" placeholder="min"
                      onChange={(e) => setEditingForm((p) => p && ({ ...p, regrasSaboresMin: e.target.value }))}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
                    <input value={editingForm.regrasSaboresMax} type="number" placeholder="máx"
                      onChange={(e) => setEditingForm((p) => p && ({ ...p, regrasSaboresMax: e.target.value }))}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button onClick={() => setEditingForm(null)}
              className="flex-1 py-3 border rounded-xl text-sm font-medium hover:bg-gray-50 transition">
              Cancelar
            </button>
            <button onClick={save} disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 disabled:opacity-50 transition">
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              {saving ? "Salvando..." : "Salvar"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Lista de produtos
  const grouped = categories.map((cat) => ({
    cat,
    items: products.filter((p) => p.category === cat.id),
  }));

  return (
    <div className="space-y-6">
      <button onClick={openNew}
        className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-purple-300 text-purple-600 rounded-xl font-medium hover:border-purple-400 hover:bg-purple-50 transition">
        <Plus className="w-5 h-5" />
        Adicionar produto
      </button>

      {grouped.map(({ cat, items }) => (
        <div key={cat.id}>
          <h3 className="font-bold text-gray-700 mb-2 flex items-center gap-2">
            <span>{cat.icon}</span> {cat.name}
            <span className="text-xs text-gray-400 font-normal">({items.length})</span>
          </h3>
          <div className="space-y-2">
            {items.map((product, i) => (
              <div key={product.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border">
                {product.image && (
                  <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-800 text-sm truncate">{product.name}</p>
                  <p className="text-xs text-gray-500">
                    {product.size} · <span className="font-semibold text-purple-700">R$ {product.price.toFixed(2).replace(".", ",")}</span>
                  </p>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button onClick={() => openEdit(product, i)}
                    className="p-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => deleteProduct(product.id, product.name)}
                    disabled={deletingId === product.id}
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-50">
                    {deletingId === product.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            ))}
            {items.length === 0 && (
              <p className="text-xs text-gray-400 text-center py-2">Nenhum produto nesta categoria</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function FormField({
  label, value, onChange, placeholder, type = "text",
}: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
    </div>
  );
}
