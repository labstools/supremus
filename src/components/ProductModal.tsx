import { useState, useEffect } from "react";
import { X, Minus, Plus, Check, AlertCircle } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useStoreData } from "@/context/StoreDataContext";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { OptionGroup } from "@/components/product/OptionGroup";
import { ObservationField } from "@/components/product/ObservationField";
import { OptionType } from "@/data/products";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onOpenCart: () => void;
}

export function ProductModal({
  product,
  onClose,
  onOpenCart,
}: ProductModalProps) {
  const { addItem } = useCart();

  const [selectedAdicionais, setSelectedAdicionais] = useState<string[]>([]);
  const [selectedCoberturas, setSelectedCoberturas] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [observation, setObservation] = useState("");
  const [selectedSabores, setSelectedSabores] = useState<string[]>([]);

  const { isOpen, storeStatusMessage } = useStoreData();
  const storeStatus = { isOpen, message: storeStatusMessage };

  const MIN_ADICIONAIS = product.regras?.adicionais?.min ?? 0;
  const MAX_ADICIONAIS = product.regras?.adicionais?.max ?? Infinity;

  const adicionais = product.adicionais ?? [];
  const sabores = product.sabores ?? [];
  const coberturas = product.coberturas ?? [];

  const isGelato = product.category === "gelatos";

  // Trava scroll do fundo (comportamento profissional)
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const toggleAdicional = (item: string) => {
    setSelectedAdicionais((prev) => {
      if (prev.includes(item)) return prev.filter((i) => i !== item);
      if (prev.length >= MAX_ADICIONAIS) {
        toast.error(`Máximo de ${MAX_ADICIONAIS} adicionais`);
        return prev;
      }
      return [...prev, item];
    });
  };

  const toggleCobertura = (item: string) => {
    setSelectedCoberturas((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const MIN_SABORES = product.regras?.sabores?.min ?? 0;
  const MAX_SABORES = product.regras?.sabores?.max ?? Infinity;

  const toggleSabor = (item: string) => {
    setSelectedSabores((prev) => {
      if (prev.includes(item)) return prev.filter((s) => s !== item);

      if (prev.length >= MAX_SABORES) {
        toast.error(`Máximo de ${MAX_SABORES} sabores`);
        return prev;
      }

      return [...prev, item];
    });
  };

  const precisaAdicional = adicionais.length > 0;
  const precisaSabor = sabores.length > 0;

  const canAdd =
    (!precisaAdicional || selectedAdicionais.length >= MIN_ADICIONAIS) &&
    (!precisaSabor || selectedSabores.length >= MIN_SABORES);

  const itemTotal = product.price * quantity;

  const handleAddToCart = () => {
    if (!isOpen) {
      toast.error("Loja fechada no momento", {
        description: storeStatus.message,
      });
      return;
    }

    if (!canAdd) {
      toast.error(`Escolha pelo menos ${MIN_ADICIONAIS} adicional`);
      return;
    }

    const adicionaisFormatados = [
      ...selectedSabores.map((name) => ({
        id: name.toLowerCase().replace(/\s+/g, "-"),
        name,
        price: 0,
        type: "sabor" as OptionType,
      })),
      ...selectedAdicionais.map((name) => ({
        id: name.toLowerCase().replace(/\s+/g, "-"),
        name,
        price: 0,
        type: "adicional" as OptionType,
      })),
      ...selectedCoberturas.map((name) => ({
        id: name.toLowerCase().replace(/\s+/g, "-"),
        name,
        price: 0,
        type: "cobertura" as OptionType,
      })),
    ];

    addItem({
      product,
      adicionais: adicionaisFormatados,
      quantity,
      observation,
    });

    onClose();
    onOpenCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur supports-[backdrop-filter]:backdrop-blur-sm 
  flex items-end sm:items-center sm:justify-center 
  min-h-[100dvh] 
  overscroll-none touch-none"
    >
      <div
        className="
    bg-white 
    w-full 
    max-w-lg sm:max-w-xl md:max-w-2xl

    max-h-[100dvh]
    h-auto
    sm:h-auto
    sm:max-h-[90vh]
    rounded-none sm:rounded-2xl 
    overflow-hidden 
    flex flex-col 
    shadow-xl
    animate-in 
    slide-in-from-bottom 
    fade-in 
    duration-300
  "
      >
        {/* IMAGEM */}
        <div className="relative w-full aspect-[16/9] bg-gray-100 overflow-hidden shrink-0">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              Sem imagem
            </div>
          )}

          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-black/50 text-white rounded-full p-2 backdrop-blur-md shadow-lg hover:scale-105 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* INFORMAÇÕES */}
        <div className="p-4 border-b shrink-0">
          <h2 className="text-lg font-bold text-gray-900 leading-tight">
            {product.name}
          </h2>
          <p className="text-sm text-gray-500 mt-1">{product.size}</p>
          <p className="text-lg font-bold text-purple-700 mt-2">
            R$ {product.price.toFixed(2).replace(".", ",")}
          </p>
        </div>

        {/* LOJA FECHADA */}
        {!storeStatus.isOpen && (
          <div className="mx-4 mt-3 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="text-sm text-red-600">{storeStatus.message}</p>
          </div>
        )}

        {/* CONTEÚDO */}
        <div className="flex-1 overflow-y-auto p-4 overscroll-none space-y-4">
          {/* GELATOS: adicionais primeiro */}
          {isGelato && adicionais.length > 0 && (
            <OptionGroup
              title={`Escolha ${MAX_ADICIONAIS} adicionais`}
              items={adicionais}
              selected={selectedAdicionais}
              onToggle={toggleAdicional}
              min={MIN_ADICIONAIS}
              max={MAX_ADICIONAIS}
              required
              highlight
            />
          )}

          {isGelato && sabores.length > 0 && (
            <OptionGroup
              title="Sabores"
              items={sabores}
              selected={selectedSabores}
              onToggle={toggleSabor}
              min={MIN_SABORES}
              max={MAX_SABORES}
              required
              highlight
            />
          )}

          {/* NÃO GELATO (açaí e milkshake continuam iguais) */}
          {!isGelato && sabores.length > 0 && (
            <OptionGroup
              title="Sabores"
              items={sabores}
              selected={selectedSabores}
              onToggle={toggleSabor}
              min={1}
              max={1}
              required
              highlight
            />
          )}

          {!isGelato && adicionais.length > 0 && (
            <OptionGroup
              title={`Escolha ${MAX_ADICIONAIS} adicionais`}
              items={adicionais}
              selected={selectedAdicionais}
              onToggle={toggleAdicional}
              min={MIN_ADICIONAIS}
              max={MAX_ADICIONAIS}
              required
              highlight
            />
          )}

          {/* Coberturas continuam para todos */}
          {coberturas.length > 0 && (
            <OptionGroup
              title="Coberturas"
              items={coberturas}
              selected={selectedCoberturas}
              onToggle={toggleCobertura}
              highlight
            />
          )}

          <ObservationField value={observation} onChange={setObservation} />
        </div>

        {/* FOOTER */}
        <div className="sticky bottom-0 p-4 bg-white border-t shadow-[0_-4px_20px_rgba(0,0,0,0.06)] pb-[env(safe-area-inset-bottom)]">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 bg-gray-200 rounded-full active:scale-95 transition"
              >
                <Minus className="w-4 h-4 mx-auto" />
              </button>

              <span className="font-bold">{quantity}</span>

              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 bg-gray-200 rounded-full active:scale-95 transition"
              >
                <Plus className="w-4 h-4 mx-auto" />
              </button>
            </div>

            <span className="font-bold text-purple-700">
              R$ {itemTotal.toFixed(2).replace(".", ",")}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!storeStatus.isOpen || !canAdd}
            className={cn(
              "w-full py-3 font-semibold rounded-lg transition active:scale-[0.98] mb-2",
              storeStatus.isOpen && canAdd
                ? "bg-purple-600 text-white hover:bg-purple-700"
                : "bg-gray-300 text-gray-500"
            )}
          >
            {!storeStatus.isOpen
              ? "Loja Fechada"
              : !canAdd
              ? "Escolha ao menos 1 adicional"
              : "Adicionar ao pedido"}
          </button>
        </div>
      </div>
    </div>
  );
}
