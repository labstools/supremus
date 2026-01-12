import acaiImage from "@/assets/acai.jpeg";



export interface Product {
  id: string;
  name: string;
  category: string;
  size: string;
  price: number;
  description?: string;
  image?: string;
}

export interface Adicional {
  id: string;
  name: string;
  price: number;
   required?: boolean; 
}

export interface ProductOptionGroup {
  id: string;
  title: string;
  required: boolean;
  min: number;
  max: number;
  items: Adicional[];

}

export interface Product {
  id: string;
  name: string;
  category: string;
  size: string;
  price: number;
  description?: string;
  image?: string;
  optionGroups?: ProductOptionGroup[];

  adicionais?: string[];
  coberturas?: string[];
}

export const categories = [
  { id: "acai", name: "Açaí", icon: "" },
  { id: "milkshake", name: "Milkshake", icon: "" },
  { id: "gelatos", name: "Gelatos", icon: "" },
];

export const products: Product[] = [
  // Açaí no Copo
  {
    id: "acai-300-2-adicionais",
    name: "Açaí 300ml - 2 Adicionais + Cobertura",
    category: "acai",
    size: "300ml",
    price: 12.1,
    description:
      "Açaí super cremoso de 300ml com direito a cobertura e 2 adicionais!",
      image: acaiImage,
    adicionais: [
      "CREME DE COOKIES",
      "CREME DE AVELÃ",
      "CEREJA",
      "MORANGO",
      "KIWI",
      "BANANA",
      "MORANGO EM CALDAS",
      "JUJUBA",
      "AMORA FINE",
      "BANANA FINE",
      "MARSHMALLOW",
      "OVO MALTIME",
      "GOTAS DE CHOCOLATE",
      "CREME DE PISTACHE",
      "CREME DE NINHO",
      "CREME DE CUPUAÇU",
      "CREME DE CHOCOLATE",
      "CREME DE MORANGO",
      "NESTON",
      "FARINHA LACTEA",
      "PAÇOQUITA",
      "AMENDOIM TRITURADO",
      "COOKIES GRANULADOS",
      "FLOCOS DE ARROZ",
      "FLOCOS DE TAPIOCA",
      "GRANOLA",
      "SUCRILHOS",
      "DOCE DE LEITE",
      "LEITE EM PÓ",
      "CHOCOBALL",
      "M&M",
      "CASTANHA",
      "CASTANHA TRITURADA",
      "CASTANHA CARAMELIZADA",
      "TUBETES CHOCOLATE",
      "GRANULADO DE CHOCOLATE",
      "CHOCOMINE",
      "AMENDOIM",
    ],
    coberturas: [
      "LEITE CONDENSADO",
      "COBERTURA DE MORANGO",
      "COBERTURA DE CHOCOLATE",
      "COBERTURA DE TUTTI FRUIT",
      "COBERTURA DE MARACUJÁ",
      "COBERTURA DE MENTA",
      "COBERTURA DE UVA",
      "COBERTURA DE KIWI",
      "COBERTURA FINI BANANA",
      "COBERTURA FINI DENTADURA",
    ],
  },

  {
    id: "copo-400",
    name: "Açaí no Copo",
    category: "acai",
    size: "400ml",
    price: 15.0,
    description: "Açaí puro cremoso",
  },
  {
    id: "copo-500",
    name: "Açaí no Copo",
    category: "acai",
    size: "500ml",
    price: 18.0,
    description: "Açaí puro cremoso",
  },
  {
    id: "copo-700",
    name: "Açaí no Copo",
    category: "acai",
    size: "700ml",
    price: 24.0,
    description: "Açaí puro cremoso",
  },
  {
    id: "copo-1l",
    name: "Açaí no Copo",
    category: "acai",
    size: "1 Litro",
    price: 32.0,
    description: "Açaí puro cremoso",
  },

  // Açaí na Tigela
  {
    id: "tigela-300",
    name: "Açaí na Tigela",
    category: "acai",
    size: "300ml",
    price: 14.0,
    description: "Com granola e banana",
  },
  {
    id: "tigela-400",
    name: "Açaí na Tigela",
    category: "acai",
    size: "400ml",
    price: 17.0,
    description: "Com granola e banana",
  },
  {
    id: "tigela-500",
    name: "Açaí na Tigela",
    category: "acai",
    size: "500ml",
    price: 20.0,
    description: "Com granola e banana",
  },
  {
    id: "tigela-700",
    name: "Açaí na Tigela",
    category: "acai",
    size: "700ml",
    price: 26.0,
    description: "Com granola e banana",
  },

  // Combos
  {
    id: "combo-casal",
    name: "Combo Casal",
    category: "acai",
    size: "2x 400ml",
    price: 28.0,
    description: "2 açaís + 4 adicionais",
  },
  {
    id: "combo-familia",
    name: "Combo Família",
    category: "acai",
    size: "4x 300ml",
    price: 42.0,
    description: "4 açaís + 8 adicionais",
  },
  {
    id: "combo-supremo",
    name: "Combo Supremo",
    category: "acai",
    size: "1L + 500ml",
    price: 45.0,
    description: "Açaí + todos adicionais",
  },
];

// Adicionais obrigatórios (cliente deve escolher pelo menos 1)
export const adicionaisObrigatorios: Adicional[] = [
  {
    id: "base-tradicional",
    name: "Base Tradicional",
    price: 0,
    required: true,
  },
  { id: "base-zero", name: "Base Zero Açúcar", price: 0, required: true },
];

// Adicionais opcionais
export const adicionaisOpcionais: Adicional[] = [
  { id: "leite-condensado", name: "Leite Condensado", price: 2.0 },
  { id: "granola", name: "Granola", price: 2.0 },
  { id: "pacoca", name: "Paçoca", price: 2.5 },
  { id: "morango", name: "Morango", price: 3.0 },
  { id: "banana", name: "Banana", price: 2.0 },
  { id: "nutella", name: "Nutella", price: 4.0 },
  { id: "leite-ninho", name: "Leite Ninho", price: 3.0 },
  { id: "creme-avela", name: "Creme de Avelã", price: 3.5 },
  { id: "mel", name: "Mel", price: 2.0 },
  { id: "amendoim", name: "Amendoim", price: 2.0 },
  { id: "coco-ralado", name: "Coco Ralado", price: 2.0 },
  { id: "kiwi", name: "Kiwi", price: 3.0 },
  { id: "uva", name: "Uva", price: 3.0 },
  { id: "chocoball", name: "Chocoball", price: 2.5 },
  { id: "confete", name: "Confete", price: 2.5 },
  { id: "bis", name: "Bis", price: 3.0 },
];

// Todos os adicionais combinados (para compatibilidade)
export const adicionais: Adicional[] = [
  ...adicionaisObrigatorios,
  ...adicionaisOpcionais,
];

export const WHATSAPP_NUMBER = "5585921918622";
