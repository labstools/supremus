import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useStoreData } from "@/context/StoreDataContext";
import { DeliveryType } from "./Cart";
import { cn } from "@/lib/utils";

interface ClientData {
  name: string;
  phone: string;
  street: string;
  number: string;
  complement: string;
}

interface Props {
  deliveryType: DeliveryType;
  clientData: ClientData;
  onBack: () => void;
  onClose: () => void;
}

type PaymentMethod = "pix" | "credito" | "debito" | "dinheiro";

export function CartStepPayment({ deliveryType, clientData, onBack }: Props) {
  const { items, total } = useCart();
  const { config } = useStoreData();
  const WHATSAPP_NUMBER = config.whatsapp;

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(
    null
  );
  const [changeAmount, setChangeAmount] = useState("");

  const isValid =
    paymentMethod &&
    (paymentMethod !== "dinheiro" || changeAmount.trim() !== "");

  const handleSend = () => {
    if (!isValid) return;

    let msg = "";
    msg += "🛒 *NOVO PEDIDO*\n";
    msg += "━━━━━━━━━━━━━━\n\n";

    // Cliente
    msg += `👤 *Cliente:* ${clientData.name}\n`;
    msg += `📞 *Telefone:* ${clientData.phone}\n\n`;

    // Tipo de pedido
    if (deliveryType === "entrega") {
      msg += `📦 *Tipo:* ENTREGA\n`;
      msg += `📍 *Endereço:* ${clientData.street}, ${clientData.number}`;
      if (clientData.complement) msg += ` - ${clientData.complement}`;
      msg += `\n`;
    } else {
      msg += `📦 *Tipo:* RETIRADA NO LOCAL\n`;
    }

    msg += "\n━━━━━━━━━━━━━━\n";
    msg += "🧾 *ITENS DO PEDIDO*\n";

    items.forEach((item) => {
      msg += `• ${item.quantity}x *${item.product.name}*\n`;

      const sabores = item.adicionais?.filter((a) => a.type === "sabor") || [];
      const adicionais =
        item.adicionais?.filter((a) => a.type === "adicional") || [];
      const coberturas =
        item.adicionais?.filter((a) => a.type === "cobertura") || [];

      if (sabores.length > 0) {
        msg += `   🍧 *Sabores:* ${sabores.map((a) => a.name).join(", ")}\n`;
      }

      if (adicionais.length > 0) {
        msg += `   ➕ *Adicionais:* ${adicionais
          .map((a) => a.name)
          .join(", ")}\n`;
      }

      if (coberturas.length > 0) {
        msg += `   🍫 *Coberturas:* ${coberturas
          .map((a) => a.name)
          .join(", ")}\n`;
      }

      if (item.observation) {
        msg += `   📝 Observações: ${item.observation}\n`;
      }

      msg += "\n";
    });

    msg += "━━━━━━━━━━━━━━\n";
    msg += `💰 *TOTAL:* R$ ${total.toFixed(2).replace(".", ",")}\n`;

    // Pagamento
    msg += `💳 *Pagamento:* ${paymentMethod.toUpperCase()}\n`;
    if (paymentMethod === "dinheiro") {
      msg += `💵 *Troco para:* R$ ${changeAmount}\n`;
    }

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  return (
    <>
      {/* Header */}
      <div className="flex items-center gap-2 p-4 border-b">
        <button onClick={onBack}>
          <ChevronLeft />
        </button>
        <h2 className="font-bold">Pagamento</h2>
      </div>

      {/* Conteúdo */}
      <div className="flex-1 p-4 space-y-6 overflow-y-auto">
        <div>
          <p className="font-medium mb-2">Total do pedido</p>
          <p className="text-xl font-bold text-purple-700">
            R$ {total.toFixed(2).replace(".", ",")}
          </p>
        </div>

        {/* Métodos */}
        <div>
          <p className="font-semibold mb-2">Forma de pagamento</p>

          <div className="grid grid-cols-2 gap-3">
            {[
              { id: "pix", label: "PIX" },
              { id: "credito", label: "Crédito" },
              { id: "debito", label: "Débito" },
              { id: "dinheiro", label: "Dinheiro" },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setPaymentMethod(opt.id as PaymentMethod)}
                className={cn(
                  "p-3 rounded-lg border font-medium transition",
                  paymentMethod === opt.id
                    ? "border-purple-600 bg-[#F7F2FA] text-purple-700"
                    : "border-gray-300"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Troco */}
        {paymentMethod === "dinheiro" && (
          <div>
            <label className="block text-sm font-medium mb-1">
              Troco para quanto?
            </label>
            <input
              type="number"
              placeholder="Ex: 50"
              value={changeAmount}
              onChange={(e) => setChangeAmount(e.target.value)}
              className="w-full p-3 border rounded-lg"
            />
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t bg-white">
        <button
          onClick={handleSend}
          disabled={!isValid}
          className={cn(
            "w-full py-3 rounded-lg font-semibold transition",
            isValid
              ? "bg-green-600 text-white hover:bg-green-700"
              : "bg-gray-300 text-gray-500"
          )}
        >
          Finalizar pedido no WhatsApp
        </button>
      </div>
    </>
  );
}
