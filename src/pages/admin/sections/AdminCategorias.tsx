import { useState } from "react";
import { collection, doc, setDoc, deleteDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useStoreData } from "@/context/StoreDataContext";
import { toast } from "sonner";
import { Trash2, Plus, Loader2 } from "lucide-react";

export function AdminCategorias() {
  const { categories } = useStoreData();
  const [newName, setNewName] = useState("");
  const [newIcon, setNewIcon] = useState("");
  const [adding, setAdding] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function addCategory() {
    if (!newName.trim()) return;
    setAdding(true);
    try {
      const id = newName.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
      await setDoc(doc(collection(db, "categories"), id), {
        name: newName.trim(),
        icon: newIcon.trim(),
        order: categories.length,
      });
      setNewName("");
      setNewIcon("");
      toast.success("Categoria adicionada!");
    } catch {
      toast.error("Erro ao adicionar categoria");
    } finally {
      setAdding(false);
    }
  }

  async function deleteCategory(id: string) {
    if (!confirm(`Remover categoria "${id}"? Os produtos desta categoria não serão apagados.`)) return;
    setDeletingId(id);
    try {
      await deleteDoc(doc(db, "categories", id));
      toast.success("Categoria removida");
    } catch {
      toast.error("Erro ao remover categoria");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Lista */}
      <div className="space-y-2">
        {categories.map((cat) => (
          <div key={cat.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border dark:border-gray-700">
            <div className="flex items-center gap-3">
              <span className="text-xl">{cat.icon}</span>
              <span className="font-medium text-gray-800 dark:text-gray-100">{cat.name}</span>
              <span className="text-xs text-gray-400 dark:text-gray-500">({cat.id})</span>
            </div>
            <button
              onClick={() => deleteCategory(cat.id)}
              disabled={deletingId === cat.id}
              className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition disabled:opacity-50"
            >
              {deletingId === cat.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
            </button>
          </div>
        ))}
        {categories.length === 0 && (
          <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-4">Nenhuma categoria</p>
        )}
      </div>

      {/* Adicionar */}
      <div className="border-t dark:border-gray-800 pt-6">
        <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-4">Nova categoria</h3>
        <div className="flex flex-col gap-3">
          <div className="flex gap-3">
            <input
              value={newIcon}
              onChange={(e) => setNewIcon(e.target.value)}
              placeholder="Emoji"
              className="w-16 shrink-0 border dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-center bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Nome da categoria"
              onKeyDown={(e) => e.key === "Enter" && addCategory()}
              className="flex-1 min-w-0 border dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>
          <button
            onClick={addCategory}
            disabled={adding || !newName.trim()}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 disabled:opacity-50 transition"
          >
            {adding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
}
