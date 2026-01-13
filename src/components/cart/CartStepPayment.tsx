import { ChevronLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { WHATSAPP_NUMBER } from "@/data/products";
import { DeliveryType } from "./Cart";

interface Props {
  deliveryType: DeliveryType;
  clientData: { name: string; address: string };
  onBack: () => void;
  onClose: () => void;
}

export function CartStepPayment({ deliveryType, clientData, onBack }: Props) {
  const { items, total } = useCart();

  const handleSend = () => {
    let msg = `*Novo pedido*\n\n`;
    msg += `Nome: ${clientData.name}\n`;
    if (deliveryType === "entrega") {
      msg += `Endereço: ${clientData.address}\n`;
    }

    msg += `\nItens:\n`;

    items.forEach((item) => {
      msg += `- ${item.quantity}x ${item.product.name}\n`;
    });

    msg += `\nTotal: R$ ${total.toFixed(2).replace(".", ",")}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
    );
  };

  return (
    <>
      <div className="flex items-center gap-2 p-4 border-b">
        <button onClick={onBack}>
          <ChevronLeft />
        </button>
        <h2 className="font-bold">Pagamento</h2>
      </div>

      <div className="flex-1 p-4 space-y-3">
        <p className="font-medium">Pagamento será feito direto no WhatsApp.</p>
        <p>
          Total: <strong>R$ {total.toFixed(2).replace(".", ",")}</strong>
        </p>
      </div>

      <div className="p-4 border-t">
        <button
          onClick={handleSend}
          className="w-full bg-green-600 text-white py-3 rounded-lg"
        >
          Finalizar pedido no WhatsApp
        </button>
      </div>
    </>
  );
}
