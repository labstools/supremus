import { useRef, useState } from "react";
import { collection, doc, setDoc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { uploadImage } from "@/lib/cloudinary";
import { ImageCropModal } from "@/components/admin/ImageCropModal";
import { useStoreData } from "@/context/StoreDataContext";
import { Product } from "@/data/products";
import { toast } from "sonner";
import { ImagePlus, Pencil, Trash2, Plus, X, Loader2, ChevronDown, ChevronUp, GripVertical, Check } from "lucide-react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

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
  active: boolean;
}

type FirestoreProduct = Product & { order?: number; active?: boolean; imageUrl?: string };

function productToForm(p: FirestoreProduct, index: number): ProductForm {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    size: p.size,
    price: String(p.price),
    description: p.description ?? "",
    imageUrl: p.imageUrl ?? "",
    adicionais: (p.adicionais ?? []).join("\n"),
    sabores: (p.sabores ?? []).join("\n"),
    coberturas: (p.coberturas ?? []).join("\n"),
    regrasAdicionaisMin: String(p.regras?.adicionais?.min ?? ""),
    regrasAdicionaisMax: String(p.regras?.adicionais?.max ?? ""),
    regrasSaboresMin: String(p.regras?.sabores?.min ?? ""),
    regrasSaboresMax: String(p.regras?.sabores?.max ?? ""),
    order: String(p.order ?? index),
    active: p.active !== false,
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
    active: f.active,
  };
}

const emptyForm: ProductForm = {
  id: "", name: "", category: "", size: "", price: "", description: "",
  imageUrl: "", adicionais: "", sabores: "", coberturas: "",
  regrasAdicionaisMin: "", regrasAdicionaisMax: "",
  regrasSaboresMin: "", regrasSaboresMax: "",
  order: "0", active: true,
};

// ─── ITEM SORTÁVEL ───────────────────────────────────────
function SortableProductItem({
  product,
  onEdit,
  onDelete,
  onToggleActive,
  deletingId,
  togglingId,
}: {
  product: FirestoreProduct;
  onEdit: () => void;
  onDelete: () => void;
  onToggleActive: () => void;
  deletingId: string | null;
  togglingId: string | null;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: product.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };
  const isActive = (product as any).active !== false;

  return (
    <div ref={setNodeRef} style={style} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border dark:border-gray-700">
      <button {...attributes} {...listeners} className="touch-none text-gray-300 dark:text-gray-600 hover:text-gray-500 dark:hover:text-gray-400 cursor-grab active:cursor-grabbing">
        <GripVertical className="w-4 h-4" />
      </button>

      {product.image && (
        <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
      )}

      <div className="flex-1 min-w-0">
        <p className={`font-medium text-sm truncate ${isActive ? "text-gray-800 dark:text-gray-100" : "text-gray-400 dark:text-gray-600 line-through"}`}>
          {product.name}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {product.size} · <span className="font-semibold text-purple-700 dark:text-purple-400">R$ {product.price.toFixed(2).replace(".", ",")}</span>
        </p>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {/* Toggle ativo */}
        <button
          onClick={onToggleActive}
          disabled={togglingId === product.id}
          title={isActive ? "Desativar produto" : "Ativar produto"}
          className={`relative w-10 h-6 rounded-full transition-colors disabled:opacity-50 ${isActive ? "bg-green-500" : "bg-gray-300"}`}
        >
          {togglingId === product.id ? (
            <Loader2 className="w-3 h-3 animate-spin absolute top-1.5 left-3.5 text-white" />
          ) : (
            <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${isActive ? "left-5" : "left-1"}`} />
          )}
        </button>

        <button onClick={onEdit} className="p-2 text-gray-500 dark:text-gray-400 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition">
          <Pencil className="w-4 h-4" />
        </button>
        <button onClick={onDelete} disabled={deletingId === product.id}
          className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition disabled:opacity-50">
          {deletingId === product.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

// ─── ADMIN PRODUTOS ──────────────────────────────────────
export function AdminProdutos() {
  const { allProducts: rawProducts, categories } = useStoreData();
  const allProducts = rawProducts as FirestoreProduct[];

  const [editingForm, setEditingForm] = useState<ProductForm | null>(null);
  const [originalForm, setOriginalForm] = useState<ProductForm | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [cropFile, setCropFile] = useState<File | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const isDirty = editingForm && originalForm &&
    JSON.stringify(editingForm) !== JSON.stringify(originalForm);

  function openEdit(product: FirestoreProduct, index: number) {
    if (isDirty && !confirm("Tem alterações não salvas. Deseja descartar?")) return;
    setIsNew(false);
    const form = productToForm(product, index);
    setEditingForm(form);
    setOriginalForm(form);
    setShowAdvanced(false);
  }

  function openNew() {
    if (isDirty && !confirm("Tem alterações não salvas. Deseja descartar?")) return;
    setIsNew(true);
    const form = { ...emptyForm, order: String(allProducts.length) };
    setEditingForm(form);
    setOriginalForm(form);
    setShowAdvanced(false);
  }

  function tryClose() {
    if (isDirty && !confirm("Tem alterações não salvas. Deseja descartar?")) return;
    setEditingForm(null);
    setOriginalForm(null);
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
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        setEditingForm(null);
        setOriginalForm(null);
      }, 1000);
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

  async function toggleActive(product: FirestoreProduct) {
    const isActive = product.active !== false;
    setTogglingId(product.id);
    try {
      await updateDoc(doc(db, "products", product.id), { active: !isActive });
      toast.success(isActive ? "Produto desativado" : "Produto ativado");
    } catch {
      toast.error("Erro ao atualizar produto");
    } finally {
      setTogglingId(null);
    }
  }

  async function uploadProductImage(file: File) {
    setUploadingImage(true);
    try {
      const url = await uploadImage(file);
      setEditingForm((p) => p && ({ ...p, imageUrl: url }));
      toast.success("Imagem enviada!");
    } catch (e: any) {
      toast.error(e?.message ?? "Erro ao enviar imagem");
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const allIds = allProducts.map((p) => p.id);
    const oldIndex = allIds.indexOf(active.id as string);
    const newIndex = allIds.indexOf(over.id as string);
    const reordered = arrayMove(allProducts, oldIndex, newIndex);

    try {
      await Promise.all(
        reordered.map((p, i) => updateDoc(doc(db, "products", p.id), { order: i }))
      );
      toast.success("Ordem salva!");
    } catch {
      toast.error("Erro ao reordenar");
    }
  }

  // ─── FORM DE EDIÇÃO ───────────────────────────────────
  if (editingForm) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-gray-800 dark:text-gray-100 text-lg">
            {isNew ? "Novo produto" : "Editar produto"}
          </h3>
          <button onClick={tryClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-500 dark:text-gray-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {isDirty && (
          <div className="mb-4 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-700">
            Alterações não salvas
          </div>
        )}

        <div className="space-y-4">
          {/* Foto do produto */}
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Foto do produto</label>
            <div className="mt-2 flex items-center gap-3">
              <div
                className="w-20 h-20 rounded-xl border dark:border-gray-700 overflow-hidden bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0 cursor-pointer"
                onClick={() => imageInputRef.current?.click()}
              >
                {editingForm.imageUrl ? (
                  <img src={editingForm.imageUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                  <ImagePlus className="w-6 h-6 text-gray-400" />
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  disabled={uploadingImage}
                  onClick={() => imageInputRef.current?.click()}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
                    uploadingImage
                      ? "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
                      : "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/40"
                  }`}
                >
                  {uploadingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImagePlus className="w-4 h-4" />}
                  {uploadingImage ? "Enviando..." : editingForm.imageUrl ? "Trocar foto" : "Enviar foto"}
                </button>
                {editingForm.imageUrl && !uploadingImage && (
                  <button
                    type="button"
                    onClick={() => setEditingForm((p) => p && ({ ...p, imageUrl: "" }))}
                    className="text-xs text-red-500 hover:text-red-600 text-left px-1"
                  >
                    Remover foto
                  </button>
                )}
              </div>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setCropFile(file);
                  e.target.value = "";
                }}
              />
            </div>
          </div>

          <FormField label="Nome *" value={editingForm.name}
            onChange={(v) => setEditingForm((p) => p && ({ ...p, name: v }))} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Categoria *</label>
              <select value={editingForm.category}
                onChange={(e) => setEditingForm((p) => p && ({ ...p, category: e.target.value }))}
                className="mt-1 w-full border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400">
                <option value="">Selecione...</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <FormField label="Tamanho" value={editingForm.size}
              onChange={(v) => setEditingForm((p) => p && ({ ...p, size: v }))} placeholder="300ml, 500g..." />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PriceField label="Preço *" value={editingForm.price}
              onChange={(v) => setEditingForm((p) => p && ({ ...p, price: v }))} />
            <FormField label="Ordem de exibição" value={editingForm.order} type="number"
              onChange={(v) => setEditingForm((p) => p && ({ ...p, order: v }))} />
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Descrição</label>
            <textarea value={editingForm.description}
              onChange={(e) => setEditingForm((p) => p && ({ ...p, description: e.target.value }))}
              rows={2} className="mt-1 w-full border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none" />
          </div>

          {/* Toggle ativo no form */}
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border dark:border-gray-700">
            <div>
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Produto ativo</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Produtos inativos não aparecem no cardápio</p>
            </div>
            <button
              onClick={() => setEditingForm((p) => p && ({ ...p, active: !p.active }))}
              className={`relative w-11 h-6 rounded-full transition-colors ${editingForm.active ? "bg-green-500" : "bg-gray-300"}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${editingForm.active ? "left-6" : "left-1"}`} />
            </button>
          </div>

          <button onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2 text-sm text-purple-600 dark:text-purple-400 font-medium">
            {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            {showAdvanced ? "Ocultar" : "Mostrar"} adicionais, sabores e coberturas
          </button>

          {showAdvanced && (
            <div className="space-y-4 border-t dark:border-gray-700 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Adicionais (1 por linha)</label>
                  <textarea value={editingForm.adicionais}
                    onChange={(e) => setEditingForm((p) => p && ({ ...p, adicionais: e.target.value }))}
                    rows={6} className="mt-1 w-full border dark:border-gray-700 rounded-lg px-3 py-2 text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none font-mono" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Sabores (1 por linha)</label>
                  <textarea value={editingForm.sabores}
                    onChange={(e) => setEditingForm((p) => p && ({ ...p, sabores: e.target.value }))}
                    rows={6} className="mt-1 w-full border dark:border-gray-700 rounded-lg px-3 py-2 text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none font-mono" />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Coberturas (1 por linha)</label>
                <textarea value={editingForm.coberturas}
                  onChange={(e) => setEditingForm((p) => p && ({ ...p, coberturas: e.target.value }))}
                  rows={4} className="mt-1 w-full border dark:border-gray-700 rounded-lg px-3 py-2 text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none font-mono" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Adicionais (min / máx)</label>
                  <div className="flex gap-2 mt-1">
                    <input value={editingForm.regrasAdicionaisMin} type="number" placeholder="min"
                      onChange={(e) => setEditingForm((p) => p && ({ ...p, regrasAdicionaisMin: e.target.value }))}
                      className="w-full border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400" />
                    <input value={editingForm.regrasAdicionaisMax} type="number" placeholder="máx"
                      onChange={(e) => setEditingForm((p) => p && ({ ...p, regrasAdicionaisMax: e.target.value }))}
                      className="w-full border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Sabores (min / máx)</label>
                  <div className="flex gap-2 mt-1">
                    <input value={editingForm.regrasSaboresMin} type="number" placeholder="min"
                      onChange={(e) => setEditingForm((p) => p && ({ ...p, regrasSaboresMin: e.target.value }))}
                      className="w-full border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400" />
                    <input value={editingForm.regrasSaboresMax} type="number" placeholder="máx"
                      onChange={(e) => setEditingForm((p) => p && ({ ...p, regrasSaboresMax: e.target.value }))}
                      className="w-full border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {cropFile && (
            <ImageCropModal
              file={cropFile}
              onConfirm={async (cropped) => {
                setCropFile(null);
                await uploadProductImage(cropped);
              }}
              onCancel={() => setCropFile(null)}
            />
          )}

          <div className="flex gap-3 pt-2">
            <button onClick={tryClose}
              className="flex-1 py-3 border dark:border-gray-700 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition">
              Cancelar
            </button>
            <button onClick={save} disabled={saving || saved || (!isNew && !isDirty)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition ${
                saved
                  ? "bg-green-500 text-white"
                  : isNew || isDirty
                  ? "bg-purple-600 text-white hover:bg-purple-700"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed"
              }`}>
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <Check className="w-4 h-4" /> : null}
              {saving ? "Salvando..." : saved ? "Salvo!" : isNew || isDirty ? "Salvar" : "Sem alterações"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── LISTA DE PRODUTOS ────────────────────────────────
  const grouped = categories.map((cat) => ({
    cat,
    items: allProducts.filter((p) => p.category === cat.id),
  }));

  return (
    <div className="space-y-6">
      <button onClick={openNew}
        className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-purple-300 dark:border-purple-800 text-purple-600 dark:text-purple-400 rounded-xl font-medium hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition">
        <Plus className="w-5 h-5" />
        Adicionar produto
      </button>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        {grouped.map(({ cat, items }) => (
          <div key={cat.id}>
            <h3 className="font-bold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <span>{cat.icon}</span> {cat.name}
              <span className="text-xs text-gray-400 font-normal">({items.length})</span>
            </h3>
            <SortableContext items={items.map((p) => p.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-2">
                {items.map((product, i) => (
                  <SortableProductItem
                    key={product.id}
                    product={product}
                    onEdit={() => openEdit(product, i)}
                    onDelete={() => deleteProduct(product.id, product.name)}
                    onToggleActive={() => toggleActive(product)}
                    deletingId={deletingId}
                    togglingId={togglingId}
                  />
                ))}
                {items.length === 0 && (
                  <p className="text-xs text-gray-400 dark:text-gray-500 text-center py-2">Nenhum produto nesta categoria</p>
                )}
              </div>
            </SortableContext>
          </div>
        ))}
      </DndContext>
    </div>
  );
}

function FormField({ label, value, onChange, placeholder, type = "text" }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="mt-1 w-full border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" />
    </div>
  );
}

function PriceField({ label, value, onChange }: {
  label: string; value: string; onChange: (v: string) => void;
}) {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const digits = e.target.value.replace(/\D/g, "");
    const num = parseInt(digits || "0", 10) / 100;
    onChange(num.toFixed(2));
  }

  const display = value
    ? parseFloat(value).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : "";

  return (
    <div>
      <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</label>
      <div className="relative mt-1">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 dark:text-gray-400">R$</span>
        <input
          type="text"
          inputMode="numeric"
          value={display}
          onChange={handleChange}
          placeholder="0,00"
          className="w-full border dark:border-gray-700 rounded-lg pl-9 pr-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>
    </div>
  );
}
