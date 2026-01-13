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
          <div key={index} className="bg-[#F7F2FA] p-3 rounded-lg">
            <div className="flex justify-between">
              <div>
                <strong>
                  {item.quantity}x {item.product.name}
                </strong>
                <p className="text-sm text-gray-500">{item.product.size}</p>
              </div>
              <button onClick={() => removeItem(index)}>
                <Trash2 className="text-red-500" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t">
        <div className="flex justify-between mb-3">
          <span>Total</span>
          <strong>R$ {total.toFixed(2).replace(".", ",")}</strong>
        </div>

        <button
          onClick={onNext}
          disabled={items.length === 0}
          className="w-full bg-purple-600 text-white py-3 rounded-lg"
        >
          Próximo
        </button>
      </div>
    </>
  );
}
