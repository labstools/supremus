import { useState } from 'react';
import { X, Minus, Plus, Check, AlertCircle } from 'lucide-react';
import { Product, adicionaisObrigatorios, adicionaisOpcionais, Adicional } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { isStoreOpen, getStoreStatus } from '@/data/storeConfig';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { addItem } = useCart();
  const [selectedAdicionais, setSelectedAdicionais] = useState<Adicional[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [observation, setObservation] = useState('');

  const storeStatus = getStoreStatus();
  const hasRequiredAdicionais = adicionaisObrigatorios.length > 0;
  const selectedRequired = selectedAdicionais.filter(a => a.required);
  const canAdd = !hasRequiredAdicionais || selectedRequired.length > 0;

  const toggleAdicional = (adicional: Adicional) => {
    setSelectedAdicionais(prev => {
      const exists = prev.find(a => a.id === adicional.id);
      if (exists) return prev.filter(a => a.id !== adicional.id);
      return [...prev, adicional];
    });
  };

  const adicionaisTotal = selectedAdicionais.reduce((sum, add) => sum + add.price, 0);
  const itemTotal = (product.price + adicionaisTotal) * quantity;

  const handleAddToCart = () => {
    if (!isStoreOpen()) {
      toast.error('Loja fechada no momento', {
        description: storeStatus.message,
      });
      return;
    }

    if (hasRequiredAdicionais && selectedRequired.length === 0) {
      toast.error('Selecione pelo menos um adicional obrigatório');
      return;
    }

    addItem({
      product,
      adicionais: selectedAdicionais,
      quantity,
      observation: observation.trim() || undefined,
    });
    onClose();
  };

  const renderAdicionaisSection = (
    title: string,
    items: Adicional[],
    isRequired: boolean
  ) => {
    if (items.length === 0) return null;

    return (
      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">
          {title}{' '}
          <span
            className={cn(
              'font-normal text-sm',
              isRequired ? 'text-red-500' : 'text-gray-500'
            )}
          >
            ({isRequired ? 'obrigatório' : 'opcional'})
          </span>
        </h3>

        <div className="grid grid-cols-2 gap-2">
          {items.map((adicional) => {
            const isSelected = selectedAdicionais.some(a => a.id === adicional.id);

            return (
              <button
                key={adicional.id}
                onClick={() => toggleAdicional({ ...adicional, required: isRequired })}
                className={cn(
                  'flex items-center justify-between p-3 rounded-lg border transition-colors',
                  isSelected
                    ? 'border-purple-600 bg-[#F7F2FA]'
                    : 'border-gray-300 hover:border-purple-400 bg-white'
                )}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {adicional.name}
                  </p>
                  <p className="text-xs text-purple-600">
                    {adicional.price > 0
                      ? `+R$ ${adicional.price.toFixed(2).replace('.', ',')}`
                      : 'Incluso'}
                  </p>
                </div>

                {isSelected && (
                  <Check className="w-4 h-4 text-purple-600 flex-shrink-0 ml-2" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center">
      
      {/* MODAL */}
      <div className="bg-white w-full max-w-lg max-h-[90vh] rounded-t-2xl sm:rounded-2xl overflow-hidden flex flex-col shadow-xl">
        
        {/* HEADER */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div>
            <h2 className="text-lg font-bold text-gray-900">{product.name}</h2>
            <p className="text-sm text-gray-500">{product.size}</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* AVISO LOJA FECHADA */}
        {!storeStatus.isOpen && (
          <div className="mx-4 mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="text-sm text-red-600">{storeStatus.message}</p>
          </div>
        )}

        {/* CONTEÚDO */}
        <div className="flex-1 overflow-y-auto p-4 bg-white">
          
          {/* Adicionais Obrigatórios */}
          {renderAdicionaisSection('Escolha sua base', adicionaisObrigatorios, true)}
          
          {/* Adicionais Opcionais */}
          {renderAdicionaisSection('Adicionais', adicionaisOpcionais, false)}

          {/* Observações */}
          <div className="mt-4">
            <h3 className="font-semibold text-gray-900 mb-2">Observações</h3>
            <textarea
              value={observation}
              onChange={(e) => setObservation(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
              rows={2}
            />
          </div>
        </div>

        {/* FOOTER */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
              >
                <Minus className="w-4 h-4 text-gray-800" />
              </button>

              <span className="text-lg font-bold text-gray-900 w-6 text-center">
                {quantity}
              </span>

              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
              >
                <Plus className="w-4 h-4 text-gray-800" />
              </button>
            </div>

            <p className="text-lg font-bold text-purple-700">
              R$ {itemTotal.toFixed(2).replace('.', ',')}
            </p>
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={!storeStatus.isOpen || !canAdd}
            className={cn(
              'w-full py-3 font-semibold rounded-lg transition-opacity',
              storeStatus.isOpen && canAdd
                ? 'bg-purple-600 text-white hover:bg-purple-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            )}
          >
            {!storeStatus.isOpen
              ? 'Loja Fechada'
              : !canAdd
                ? 'Selecione um adicional obrigatório'
                : 'Adicionar ao carrinho'}
          </button>
        </div>
      </div>
    </div>
  );
}
