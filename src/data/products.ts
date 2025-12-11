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

export const categories = [
  { id: 'acai', name: 'Açaí', icon: '' },
  { id: 'milkshake', name: 'Milkshake', icon: '' },
  { id: 'gelatos', name: 'Gelatos', icon: '' },
];

export const products: Product[] = [
  // Açaí no Copo
  { id: 'copo-300', name: 'Açaí no Copo', category: 'acai', size: '300ml', price: 12.00, description: 'Açaí puro cremoso' },
  { id: 'copo-400', name: 'Açaí no Copo', category: 'acai', size: '400ml', price: 15.00, description: 'Açaí puro cremoso' },
  { id: 'copo-500', name: 'Açaí no Copo', category: 'acai', size: '500ml', price: 18.00, description: 'Açaí puro cremoso' },
  { id: 'copo-700', name: 'Açaí no Copo', category: 'acai', size: '700ml', price: 24.00, description: 'Açaí puro cremoso' },
  { id: 'copo-1l', name: 'Açaí no Copo', category: 'acai', size: '1 Litro', price: 32.00, description: 'Açaí puro cremoso' },
  
  // Açaí na Tigela
  { id: 'tigela-300', name: 'Açaí na Tigela', category: 'acai', size: '300ml', price: 14.00, description: 'Com granola e banana' },
  { id: 'tigela-400', name: 'Açaí na Tigela', category: 'acai', size: '400ml', price: 17.00, description: 'Com granola e banana' },
  { id: 'tigela-500', name: 'Açaí na Tigela', category: 'acai', size: '500ml', price: 20.00, description: 'Com granola e banana' },
  { id: 'tigela-700', name: 'Açaí na Tigela', category: 'acai', size: '700ml', price: 26.00, description: 'Com granola e banana' },
  
  // Combos
  { id: 'combo-casal', name: 'Combo Casal', category: 'acai', size: '2x 400ml', price: 28.00, description: '2 açaís + 4 adicionais' },
  { id: 'combo-familia', name: 'Combo Família', category: 'acai', size: '4x 300ml', price: 42.00, description: '4 açaís + 8 adicionais' },
  { id: 'combo-supremo', name: 'Combo Supremo', category: 'acai', size: '1L + 500ml', price: 45.00, description: 'Açaí + todos adicionais' },
];

// Adicionais obrigatórios (cliente deve escolher pelo menos 1)
export const adicionaisObrigatorios: Adicional[] = [
  { id: 'base-tradicional', name: 'Base Tradicional', price: 0, required: true },
  { id: 'base-zero', name: 'Base Zero Açúcar', price: 0, required: true },
];

// Adicionais opcionais
export const adicionaisOpcionais: Adicional[] = [
  { id: 'leite-condensado', name: 'Leite Condensado', price: 2.00 },
  { id: 'granola', name: 'Granola', price: 2.00 },
  { id: 'pacoca', name: 'Paçoca', price: 2.50 },
  { id: 'morango', name: 'Morango', price: 3.00 },
  { id: 'banana', name: 'Banana', price: 2.00 },
  { id: 'nutella', name: 'Nutella', price: 4.00 },
  { id: 'leite-ninho', name: 'Leite Ninho', price: 3.00 },
  { id: 'creme-avela', name: 'Creme de Avelã', price: 3.50 },
  { id: 'mel', name: 'Mel', price: 2.00 },
  { id: 'amendoim', name: 'Amendoim', price: 2.00 },
  { id: 'coco-ralado', name: 'Coco Ralado', price: 2.00 },
  { id: 'kiwi', name: 'Kiwi', price: 3.00 },
  { id: 'uva', name: 'Uva', price: 3.00 },
  { id: 'chocoball', name: 'Chocoball', price: 2.50 },
  { id: 'confete', name: 'Confete', price: 2.50 },
  { id: 'bis', name: 'Bis', price: 3.00 },
];

// Todos os adicionais combinados (para compatibilidade)
export const adicionais: Adicional[] = [
  ...adicionaisObrigatorios,
  ...adicionaisOpcionais,
];

export const WHATSAPP_NUMBER = '5585921918622'; 