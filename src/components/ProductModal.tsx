import { useState, useEffect } from "react";
import { X, Minus, Plus, Check, AlertCircle } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { isStoreOpen, getStoreStatus } from "@/data/storeConfig";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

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

  const storeStatus = getStoreStatus();

  const MIN_ADICIONAIS = 1;
  const MAX_ADICIONAIS = 2;

  const adicionais = product.adicionais ?? [];
  const coberturas = product.coberturas ?? [];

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

  const canAdd = selectedAdicionais.length >= MIN_ADICIONAIS;
  const itemTotal = product.price * quantity;

  const handleAddToCart = () => {
    if (!isStoreOpen()) {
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
      ...selectedAdicionais,
      ...selectedCoberturas,
    ].map((name) => ({
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name,
      price: 0,
    }));

    addItem({
      product,
      adicionais: adicionaisFormatados,
      quantity,
      observation: observation.trim() || undefined,
    });

    onClose();
    onOpenCart();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center">
      <div
        className="
          bg-white 
          w-full 
          max-w-lg 
          h-[90vh] 
          rounded-t-2xl sm:rounded-2xl 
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
        <div className="flex-1 overflow-y-auto p-4">
          {adicionais.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold mb-2">
                Escolha 2 adicionais
                <div className="text-xs text-gray-500 flex gap-2 mt-1">
                  <span>(Min: {MIN_ADICIONAIS})</span>
                  <span>(Max: {MAX_ADICIONAIS})</span>
                  <span className="text-red-500">Obrigatório</span>
                </div>
              </h3>

              <div className="flex flex-col gap-2">
                {adicionais.map((item) => {
                  const isSelected = selectedAdicionais.includes(item);
                  return (
                    <button
                      key={item}
                      onClick={() => toggleAdicional(item)}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-lg border transition active:scale-[0.98]",
                        isSelected
                          ? "border-purple-600 bg-[#F7F2FA]"
                          : "border-gray-300"
                      )}
                    >
                      <span className="text-sm font-medium">{item}</span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-purple-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {coberturas.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold mb-3">
                Coberturas
                <span className="ml-2 text-sm text-gray-500">(opcional)</span>
              </h3>

              <div className="flex flex-col gap-2">
                {coberturas.map((item) => {
                  const isSelected = selectedCoberturas.includes(item);
                  return (
                    <button
                      key={item}
                      onClick={() => toggleCobertura(item)}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-lg border transition active:scale-[0.98]",
                        isSelected
                          ? "border-purple-600 bg-[#F7F2FA]"
                          : "border-gray-300"
                      )}
                    >
                      <span className="text-sm font-medium">{item}</span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-purple-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* OBSERVAÇÃO */}
          <div>
            <h3 className="font-semibold mb-2">Observações</h3>
            <textarea
              value={observation}
              onChange={(e) => setObservation(e.target.value)}
              placeholder="Ex: Sem açúcar, bem gelado..."
              rows={3}
              className="w-full p-3 rounded-lg border resize-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* FOOTER */}
        <div className="sticky bottom-0 p-4 bg-white border-t shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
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
              "w-full py-3 font-semibold rounded-lg transition active:scale-[0.98]",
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
