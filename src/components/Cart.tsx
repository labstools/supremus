import { useState } from 'react';
import { X, Trash2, MessageCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { WHATSAPP_NUMBER } from '@/data/products';
import { cn } from '@/lib/utils';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Cart({ isOpen, onClose }: CartProps) {
  const { items, removeItem, clearCart, total } = useCart();

  // Campos extras para enviar no WhatsApp
  const [clientName, setClientName] = useState('');
  const [clientAddress, setClientAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [changeAmount, setChangeAmount] = useState(''); // troco se for dinheiro

  const paymentOptions = ["PIX", "Cartão", "Dinheiro"];

  // Verificação de obrigatórios
  const isValidOrder =
    clientName.trim() !== '' &&
    clientAddress.trim() !== '' &&
    paymentMethod !== '' &&
    (paymentMethod !== 'Dinheiro' || changeAmount.trim() !== '');

  const generateWhatsAppMessage = () => {
    if (items.length === 0) return '';

    let message = `*📦 Novo Pedido - Supremus Açaí*\n\n`;

    items.forEach((item, index) => {
      const adicionaisTotal = item.adicionais.reduce((sum, add) => sum + add.price, 0);
      const itemTotal = (item.product.price + adicionaisTotal) * item.quantity;

      message += `*${index + 1}. ${item.product.name}* (${item.product.size})\n`;
      message += `• Quantidade: *${item.quantity}x*\n`;

      if (item.adicionais.length > 0) {
        message += `• Adicionais: ${item.adicionais.map(a => a.name).join(', ')}\n`;
      }

      if (item.observation) {
        message += `• Obs: "${item.observation}"\n`;
      }

      message += `• Subtotal: *R$ ${itemTotal.toFixed(2).replace('.', ',')}*\n\n`;
    });

    message += `━━━━━━━━━━━━━━━━━━━━\n`;
    message += `*TOTAL DO PEDIDO:* R$ ${total.toFixed(2).replace('.', ',')}\n\n`;

    message += `📍 *Endereço:* ${clientAddress}\n`;
    message += `👤 *Nome:* ${clientName}\n`;
    message += `💳 *Pagamento:* ${paymentMethod}\n`;

    if (paymentMethod === "Dinheiro") {
      message += `💵 *Troco para:* R$ ${changeAmount}\n`;
    }

    return encodeURIComponent(message);
  };

  const handleWhatsAppOrder = () => {
    if (!isValidOrder) return;

    const message = generateWhatsAppMessage();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center">
      
      <div className="bg-white w-full max-w-lg max-h-[90vh] rounded-t-2xl sm:rounded-2xl overflow-hidden flex flex-col shadow-xl">

        {/* HEADER */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Seu Pedido</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* ITEMS */}
        <div className="flex-1 overflow-y-auto p-4 bg-white">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Seu carrinho está vazio</p>
              <p className="text-sm text-gray-400 mt-1">Adicione itens para fazer seu pedido</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, index) => {
                const adicionaisTotal = item.adicionais.reduce((sum, add) => sum + add.price, 0);
                const itemTotal = (item.product.price + adicionaisTotal) * item.quantity;

                return (
                  <div key={index} className="rounded-lg p-4" style={{ backgroundColor: '#F7F2FA' }}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{item.quantity}x {item.product.name}</h3>
                        <p className="text-sm text-gray-500">{item.product.size}</p>
                      </div>

                      <button onClick={() => removeItem(index)} className="p-1 rounded hover:bg-red-50">
                        <Trash2 className="w-4 h-4" color="#E54545" />
                      </button>
                    </div>

                    {item.adicionais.length > 0 && (
                      <p className="text-sm text-gray-600 mb-1">
                        + {item.adicionais.map(a => a.name).join(', ')}
                      </p>
                    )}

                    {item.observation && (
                      <p className="text-sm text-gray-500 italic mb-2">"{item.observation}"</p>
                    )}

                    <p className="text-sm font-semibold text-purple-700">
                      R$ {itemTotal.toFixed(2).replace('.', ',')}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* CAMPOS DO CLIENTE */}
        {items.length > 0 && (
          <div className="p-4 bg-white border-t border-gray-200 space-y-4">

            {/* Nome */}
            <div>
              <input
                type="text"
                placeholder="Seu Nome *"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              />
              {clientName.trim() === '' && <p className="text-red-500 text-xs mt-1">Obrigatório</p>}
            </div>

            {/* Endereço */}
            <div>
              <input
                type="text"
                placeholder="Endereço completo com número *"
                value={clientAddress}
                onChange={(e) => setClientAddress(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              />
              {clientAddress.trim() === '' && <p className="text-red-500 text-xs mt-1">Obrigatório</p>}
            </div>

            {/* FORMA DE PAGAMENTO */}
            <div>
              <p className="font-semibold text-gray-900 mb-2">Forma de Pagamento *</p>

              <div className="grid grid-cols-3 gap-2">
                {paymentOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => setPaymentMethod(option)}
                    className={cn(
                      "p-3 rounded-lg border text-center font-medium transition-colors",
                      paymentMethod === option
                        ? "border-purple-600 bg-[#F7F2FA] text-purple-700"
                        : "border-gray-300 bg-white text-gray-700 hover:border-purple-400"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {paymentMethod === '' && <p className="text-red-500 text-xs mt-1">Obrigatório</p>}
            </div>

            {/* TROCO SE FOR DINHEIRO */}
            {paymentMethod === "Dinheiro" && (
              <div>
                <input
                  type="number"
                  placeholder="Troco para quanto? *"
                  value={changeAmount}
                  onChange={(e) => setChangeAmount(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                {changeAmount.trim() === '' && (
                  <p className="text-red-500 text-xs mt-1">Obrigatório</p>
                )}
              </div>
            )}

          </div>
        )}

        {/* FOOTER */}
        {items.length > 0 && (
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-500">Total</span>
              <span className="text-xl font-bold text-gray-900">
                R$ {total.toFixed(2).replace('.', ',')}
              </span>
            </div>

            <button
              onClick={handleWhatsAppOrder}
              disabled={!isValidOrder}
              className={cn(
                "w-full py-3 font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors",
                isValidOrder
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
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
