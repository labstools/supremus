import { ChevronLeft } from "lucide-react";
import { DeliveryType } from "./Cart";

interface Props {
  deliveryType: DeliveryType;
  setDeliveryType: (t: DeliveryType) => void;
  clientData: { name: string; address: string };
  setClientData: (data: any) => void;
  onBack: () => void;
  onNext: () => void;
}

export function CartStepCheckout({
  deliveryType,
  setDeliveryType,
  clientData,
  setClientData,
  onBack,
  onNext,
}: Props) {
  const isValid =
    clientData.name.trim() &&
    (deliveryType === "retirada" || clientData.address.trim());

  return (
    <>
      {/* Header */}
      <div className="flex items-center gap-2 p-4 border-b">
        <button onClick={onBack}>
          <ChevronLeft />
        </button>
        <h2 className="font-bold">Checkout</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Tipo */}
        <div className="flex gap-2">
          <button
            onClick={() => setDeliveryType("entrega")}
            className={`flex-1 p-3 rounded-lg border ${
              deliveryType === "entrega" ? "bg-purple-600 text-white" : ""
            }`}
          >
            Entrega
          </button>

          <button
            onClick={() => setDeliveryType("retirada")}
            className={`flex-1 p-3 rounded-lg border ${
              deliveryType === "retirada" ? "bg-purple-600 text-white" : ""
            }`}
          >
            Retirada
          </button>
        </div>

        {/* Dados */}
        <div className="space-y-4">
          <input
            placeholder="Seu nome"
            value={clientData.name}
            onChange={(e) =>
              setClientData({ ...clientData, name: e.target.value })
            }
            className="w-full p-3 border rounded-lg"
          />

          {deliveryType === "entrega" && (
            <input
              placeholder="Endereço completo"
              value={clientData.address}
              onChange={(e) =>
                setClientData({ ...clientData, address: e.target.value })
              }
              className="w-full p-3 border rounded-lg"
            />
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t">
        <button
          onClick={onNext}
          disabled={!isValid}
          className="w-full bg-purple-600 text-white py-3 rounded-lg disabled:bg-gray-300"
        >
          Próximo
        </button>
      </div>
    </>
  );
}
