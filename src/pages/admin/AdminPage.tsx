import { useState } from "react";
import { collection, doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { StoreDataProvider } from "@/context/StoreDataContext";
import { AdminLoja } from "./sections/AdminLoja";
import { AdminProdutos } from "./sections/AdminProdutos";
import { AdminCategorias } from "./sections/AdminCategorias";
import { products as staticProducts, categories as staticCategories } from "@/data/products";
import { storeConfig } from "@/data/storeConfig";
import { toast } from "sonner";
import { LogOut, Store, Package, Tag, Download, Loader2, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD;

// ─── LOGIN ────────────────────────────────────────────────
function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  function tryLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!ADMIN_PASSWORD) {
      setError(true);
      return;
    }
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem("adminAuth", "1");
      onLogin();
    } else {
      setError(true);
      setPassword("");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-purple-100 rounded-2xl mb-4">
            <Lock className="w-7 h-7 text-purple-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Painel Admin</h1>
          <p className="text-sm text-gray-500 mt-1">Opa Açaí</p>
        </div>

        <form onSubmit={tryLogin} className="bg-white rounded-2xl shadow-sm border p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              autoFocus
              className={cn(
                "mt-1 w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400",
                error && "border-red-400 focus:ring-red-400"
              )}
              placeholder="Digite a senha"
            />
            {error && (
              <p className="text-xs text-red-500 mt-1">
                {!ADMIN_PASSWORD ? "VITE_ADMIN_PASSWORD não configurada no .env.local" : "Senha incorreta"}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}

// ─── DASHBOARD ───────────────────────────────────────────
type Tab = "loja" | "produtos" | "categorias";

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("loja");
  const [seeding, setSeeding] = useState(false);

  async function seedData() {
    if (!confirm("Importar dados de exemplo do cardápio atual para o Firebase? Isso NÃO apaga dados existentes.")) return;
    setSeeding(true);
    try {
      // Seed store config
      await setDoc(doc(db, "config", "store"), {
        name: storeConfig.name,
        whatsapp: storeConfig.contact.whatsapp,
        instagram: storeConfig.contact.instagram,
        phone: storeConfig.contact.phone,
        hours: storeConfig.hours,
        workingDays: storeConfig.workingDays,
        logoUrl: "",
        address: storeConfig.location.address,
        city: storeConfig.location.city,
        googleMapsEmbed: storeConfig.location.googleMapsEmbed,
        googleReview: storeConfig.contact.googleReview,
        copyright: storeConfig.copyright,
      });

      // Seed categories
      for (let i = 0; i < staticCategories.length; i++) {
        const cat = staticCategories[i];
        await setDoc(doc(collection(db, "categories"), cat.id), {
          name: cat.name,
          icon: cat.icon,
          order: i,
        });
      }

      // Seed products
      for (let i = 0; i < staticProducts.length; i++) {
        const p = staticProducts[i];
        await setDoc(doc(db, "products", p.id), {
          name: p.name,
          category: p.category,
          size: p.size,
          price: p.price,
          description: p.description ?? "",
          imageUrl: "",
          adicionais: p.adicionais ?? [],
          sabores: p.sabores ?? [],
          coberturas: p.coberturas ?? [],
          regras: p.regras ?? {},
          order: i,
        });
      }

      toast.success("Dados importados com sucesso!");
    } catch (e) {
      console.error(e);
      toast.error("Erro ao importar dados");
    } finally {
      setSeeding(false);
    }
  }

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "loja", label: "Loja", icon: <Store className="w-4 h-4" /> },
    { id: "produtos", label: "Produtos", icon: <Package className="w-4 h-4" /> },
    { id: "categorias", label: "Categorias", icon: <Tag className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">Painel Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={seedData}
              disabled={seeding}
              title="Importar dados iniciais"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs border rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-50 transition"
            >
              {seeding ? <Loader2 className="w-3 h-3 animate-spin" /> : <Download className="w-3 h-3" />}
              {seeding ? "Importando..." : "Importar dados"}
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs border rounded-lg text-gray-600 hover:bg-gray-50 transition"
            >
              <LogOut className="w-3 h-3" />
              Sair
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition",
                  tab === t.id
                    ? "border-purple-600 text-purple-700"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                )}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl border shadow-sm p-6">
          {tab === "loja" && <AdminLoja />}
          {tab === "produtos" && <AdminProdutos />}
          {tab === "categorias" && <AdminCategorias />}
        </div>
      </main>
    </div>
  );
}

// ─── ADMIN PAGE ──────────────────────────────────────────
export default function AdminPage() {
  const [logged, setLogged] = useState(sessionStorage.getItem("adminAuth") === "1");

  function logout() {
    sessionStorage.removeItem("adminAuth");
    setLogged(false);
  }

  if (!logged) return <AdminLogin onLogin={() => setLogged(true)} />;

  return (
    <StoreDataProvider>
      <AdminDashboard onLogout={logout} />
    </StoreDataProvider>
  );
}
