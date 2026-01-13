import { X, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface Props {
  onClose: () => void;
  onNext: () => void;
}

export function CartStepItems({ onClose, onNext }: Props) {
  const { items, removeItem, total } = useCart();

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="font-bold text-lg">Carrinho</h2>
        <button onClick={onClose}>
          <X />
        </button>
      </div>

      {/* Lista */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-[#F7F2FA] p-3 rounded-lg space-y-1"
          >
            {/* Linha principal */}
            <div className="flex justify-between items-start gap-3">
              <div className="flex-1">
                <p className="font-semibold text-gray-900">
                  {item.quantity}x {item.product.name}
                </p>
                <p className="text-sm text-gray-500">
                  {item.product.size}
                </p>
              </div>

              <button onClick={() => removeItem(index)}>
                <Trash2 className="text-red-500 w-4 h-4" />
              </button>
            </div>

            {/* Adicionais / Coberturas */}
            {item.adicionais?.length > 0 && (
              <p className="text-sm text-gray-600">
                + {item.adicionais.map((a) => a.name).join(", ")}
              </p>
            )}

            {/* Observação */}
            {item.observation && (
              <p className="text-xs text-gray-500 italic break-words whitespace-pre-wrap">
                “{item.observation}”
              </p>
            )}
          </div>
        ))}

        {items.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            Seu carrinho está vazio
          </div>
        )}
      </div>

     {/* Footer */}
<div className="p-4 border-t space-y-3">
  <div className="flex justify-between">
    <span>Total</span>
    <strong>R$ {total.toFixed(2).replace(".", ",")}</strong>
  </div>

  {/* Botão voltar para início / continuar comprando */}
  <button
    onClick={onClose}
    className="w-full border border-purple-600 text-purple-600 py-3 rounded-lg font-semibold"
  >
    {items.length === 0 ? "Ir para o início" : "Continuar comprando"}
  </button>

  {/* Botão próximo */}
  <button
    onClick={onNext}
    disabled={items.length === 0}
    className="
    w-full 
    bg-purple-600 
    text-white 
    py-3 
    rounded-lg 
    font-semibold
    disabled:bg-gray-300 
    disabled:text-gray-500
  "
        >
    Próximo
  </button>
</div>

    </>
  );
}
