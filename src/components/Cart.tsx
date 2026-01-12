import { useState } from "react";
import { X, Trash2, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { WHATSAPP_NUMBER } from "@/data/products";
import { cn } from "@/lib/utils";

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

/* ======================
   HELPERS
====================== */
const formatCurrency = (value: number) =>
  `R$ ${value.toFixed(2).replace(".", ",")}`;

const getItemTotal = (item: any) => {
  const adicionaisTotal = item.adicionais.reduce(
    (sum: number, add: any) => sum + add.price,
    0
  );

  return (item.product.price + adicionaisTotal) * item.quantity;
};

/* ======================
   COMPONENTE
====================== */
export function Cart({ isOpen, onClose }: CartProps) {
  const { items, removeItem, clearCart, total } = useCart();

  const [clientName, setClientName] = useState("");
  const [clientAddress, setClientAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [changeAmount, setChangeAmount] = useState("");

  const paymentOptions = ["PIX", "Cartão", "Dinheiro"];

  const isValidOrder =
    clientName.trim() !== "" &&
    clientAddress.trim() !== "" &&
    paymentMethod !== "" &&
    (paymentMethod !== "Dinheiro" || changeAmount.trim() !== "");

  /* ======================
     WHATSAPP MESSAGE
  ====================== */
  const chunkArray = (array: string[], size: number) => {
    const result = [];
    for (let i = 0; i < array.length; i += size) {
      result.push(array.slice(i, i + size));
    }
    return result;
  };

  const generateWhatsAppMessage = () => {
    if (items.length === 0) return "";

    let message = "";
    message += "━━━━━━━━━━━━━━\n";
    message += "    *NOVO PEDIDO*\n";
    message += "    *SUPREMUS AÇAÍ*\n";
    message += "━━━━━━━━━━━━━━\n\n";

    items.forEach((item, index) => {
      const itemTotal = getItemTotal(item);

      message += `ITEM ${index + 1}\n`;
      message += `Produto: ${item.product.name}\n`;
      message += `Tamanho: ${item.product.size}\n`;
      message += `Quantidade: ${item.quantity}x\n\n`;

      if (item.adicionais.length > 0) {
        const adicionais = item.adicionais.map((a) => a.name);
        const linhas = chunkArray(adicionais, 3);

        message += `Adicionais:\n`;
        linhas.forEach((linha) => {
          message += `  - ${linha.join(", ")}\n`;
        });
        message += "\n";
      }

      if (item.observation) {
        message += `*Observação*: ${item.observation}\n\n`;
      }

      message += `*Subtotal*: ${formatCurrency(itemTotal)}\n\n`;
      message += "━━━━━━━━━━━━━━\n\n";
    });

    message += `TOTAL DO PEDIDO: ${formatCurrency(total)}\n\n`;
    message += "━━━━━━━━━━━━━━\n";
    message += "DADOS DO CLIENTE\n";
    message += `*Nome*: ${clientName}\n`;
    message += `*Endereço*: ${clientAddress}\n`;
    message += `*Pagamento*: ${paymentMethod}\n`;

    if (paymentMethod === "Dinheiro") {
      message += `*Troco para*: ${formatCurrency(Number(changeAmount))}\n`;
    }

    message += "━━━━━━━━━━━━━━\n";

    return encodeURIComponent(message);
  };

  const handleWhatsAppOrder = () => {
    if (!isValidOrder) return;

    const message = generateWhatsAppMessage();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center">
      <div
        className="
    bg-white 
    w-full 
    max-w-lg 
    h-[100dvh] 
    max-h-[100dvh]
    rounded-none sm:rounded-2xl 
    overflow-hidden 
    flex flex-col 
    shadow-xl
  "
      >
        {/* HEADER */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Seu Pedido</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* ITENS */}
        <div className="flex-1 overflow-y-auto p-4 bg-white min-h-0 overscroll-contain touch-pan-y">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Seu carrinho está vazio</p>
              <p className="text-sm text-gray-400 mt-1">
                Adicione itens para fazer seu pedido
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, index) => {
                const itemTotal = getItemTotal(item);

                return (
                  <div key={index} className="rounded-lg p-4 bg-[#F7F2FA]">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {item.quantity}x {item.product.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {item.product.size}
                        </p>
                      </div>

                      <button
                        onClick={() => removeItem(index)}
                        className="p-1 rounded hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>

                    {item.adicionais.length > 0 && (
                      <p className="text-sm text-gray-600 mb-1">
                        + {item.adicionais.map((a) => a.name).join(", ")}
                      </p>
                    )}

                    {item.observation && (
                      <p className="text-sm text-gray-500 italic mb-2 break-words whitespace-pre-wrap">
                        "{item.observation}"
                      </p>
                    )}

                    <p className="text-sm font-semibold text-purple-700">
                      {formatCurrency(itemTotal)}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* DADOS CLIENTE */}
        {items.length > 0 && (
          <div className="p-4 bg-white border-t border-gray-200 space-y-4">
            <input
              placeholder="Seu nome *"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg"
            />

            <input
              placeholder="Endereço completo *"
              value={clientAddress}
              onChange={(e) => setClientAddress(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg"
            />

            <div>
              <p className="font-semibold mb-2">Forma de pagamento *</p>
              <div className="grid grid-cols-3 gap-2">
                {paymentOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => setPaymentMethod(option)}
                    className={cn(
                      "p-3 rounded-lg border font-medium",
                      paymentMethod === option
                        ? "border-purple-600 bg-[#F7F2FA] text-purple-700"
                        : "border-gray-300"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {paymentMethod === "Dinheiro" && (
              <input
                type="number"
                placeholder="Troco para quanto? *"
                value={changeAmount}
                onChange={(e) => setChangeAmount(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg"
              />
            )}
          </div>
        )}

        {/* FOOTER */}
        {items.length > 0 && (
          <div className="p-4 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)]">
            <div className="flex justify-between mb-4">
              <span>Total</span>
              <span className="font-bold text-lg">{formatCurrency(total)}</span>
            </div>

            <button
              onClick={handleWhatsAppOrder}
              disabled={!isValidOrder}
              className={cn(
                "w-full py-3 font-semibold rounded-lg flex justify-center gap-2",
                isValidOrder
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-gray-300 text-gray-500"
              )}
            >
              <MessageCircle className="w-5 h-5" />
              Finalizar no WhatsApp
            </button>

            <button
              onClick={clearCart}
              className="w-full py-2 mt-2 text-sm text-gray-400 hover:text-red-500"
            >
              Limpar carrinho
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
