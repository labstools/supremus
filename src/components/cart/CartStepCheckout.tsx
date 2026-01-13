import { ChevronLeft } from "lucide-react";
import { DeliveryType } from "./Cart";

interface ClientData {
  name: string;
  phone: string;
  street: string;
  number: string;
  complement: string;
}

interface Props {
  deliveryType: DeliveryType;
  setDeliveryType: (t: DeliveryType) => void;
  clientData: ClientData;
  setClientData: (data: ClientData) => void;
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
    (deliveryType === "retirada" ||
      (clientData.street.trim() && clientData.number.trim()));

  function formatPhone(value: string) {
    return value
      .replace(/\D/g, "") // remove tudo que não for número
      .replace(/^(\d{2})(\d)/g, "($1) $2") // (11) 9
      .replace(/(\d{5})(\d)/, "$1-$2") // 91234-5678
      .slice(0, 15); // limita tamanho máximo
  }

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

          <input
            placeholder="Telefone WhatsApp"
            value={clientData.phone}
            onChange={(e) =>
              setClientData({
                ...clientData,
                phone: formatPhone(e.target.value),
              })
            }
            inputMode="numeric"
            className="w-full p-3 border rounded-lg"
          />

          {deliveryType === "entrega" && (
            <>
              <input
                placeholder="Endereço"
                value={clientData.street}
                onChange={(e) =>
                  setClientData({ ...clientData, street: e.target.value })
                }
                className="w-full p-3 border rounded-lg"
              />

              <input
                placeholder="Número"
                value={clientData.number}
                onChange={(e) =>
                  setClientData({ ...clientData, number: e.target.value })
                }
                className="w-full p-3 border rounded-lg"
              />

              <input
                placeholder="Rua, Quadra, Apartamento, etc."
                value={clientData.complement}
                onChange={(e) =>
                  setClientData({ ...clientData, complement: e.target.value })
                }
                className="w-full p-3 border rounded-lg"
              />
            </>
          )}
        </div>
        {(clientData.name || clientData.phone) && (
          <button
            onClick={() => {
              localStorage.removeItem("clientData");
              setClientData({
                name: "",
                phone: "",
                street: "",
                number: "",
                complement: "",
              });
            }}
            className="text-xs text-red-500 hover:text-red-600 text-right w-full"
          >
            Limpar dados salvos
          </button>
        )}
      </div>
      {/* Footer */}
      <div className="p-4 border-t bg-white">
        <button
          onClick={() => {
            // salva no localStorage
            localStorage.setItem("clientData", JSON.stringify(clientData));
            onNext();
          }}
          disabled={!isValid}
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
