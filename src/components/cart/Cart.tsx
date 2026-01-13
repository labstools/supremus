import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { CartStepItems } from "./CartStepItems";
import { CartStepCheckout } from "./CartStepCheckout";
import { CartStepPayment } from "./CartStepPayment";

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface ClientData {
  name: string;
  phone: string;
  street: string;
  number: string;
  complement: string;
}

export type DeliveryType = "entrega" | "retirada";

export function Cart({ isOpen, onClose }: CartProps) {
  const { items } = useCart();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [deliveryType, setDeliveryType] = useState<DeliveryType>("entrega");

  const [clientData, setClientData] = useState(() => {
    const saved = localStorage.getItem("clientData");
    return saved
      ? JSON.parse(saved)
      : {
          name: "",
          phone: "",
          street: "",
          number: "",
          complement: "",
        };
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-center">
      <div className="bg-white w-full max-w-lg h-[100dvh] flex flex-col">
        {step === 1 && (
          <CartStepItems onClose={onClose} onNext={() => setStep(2)} />
        )}

        {step === 2 && (
          <CartStepCheckout
            deliveryType={deliveryType}
            setDeliveryType={setDeliveryType}
            clientData={clientData}
            setClientData={setClientData}
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
          />
        )}

        {step === 3 && (
          <CartStepPayment
            deliveryType={deliveryType}
            clientData={clientData}
            onBack={() => setStep(2)}
            onClose={onClose}
          />
        )}
      </div>
    </div>
  );
}
