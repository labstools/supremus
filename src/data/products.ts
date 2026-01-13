import acai300ml from "@/assets/Acai300ml.png";
import acai400ml from "@/assets/Acai400ml.png";
import acai500ml from "@/assets/Acai500ml.png";
import acai600ml from "@/assets/Acai600ml.png";
import acai700ml from "@/assets/Acai700ml.png";
import acai1000ml from "@/assets/Acai1000ml.jpg";
import mlk3 from "@/assets/mlk-3.jpg";
import mlk4 from "@/assets/mlk-4.png";
import mlk5 from "@/assets/mlk-5.png";
import gelato200ml from "@/assets/gelato200.png";
import gelato300ml from "@/assets/gelato300.png";
import gelato400ml from "@/assets/gelato400.png";
import gelato500ml from "@/assets/gelato500.png";
import gelato600ml from "@/assets/gelato600.png";
import gelato900ml from "@/assets/gelato900.png";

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

  adicionais?: string[];
  sabores?: string[];
  coberturas?: string[];
}

export const categories = [
  { id: "acai", name: "Açaí", icon: "" },
  { id: "milkshake", name: "Milkshake", icon: "" },
  { id: "gelatos", name: "Gelatos", icon: "" },
];

export const products: Product[] = [
  // Categoria açaí
  {
    id: "acai-300-2-adicionais",
    name: "Açaí 300ml - 2 Adicionais + Cobertura",
    category: "acai",
    size: "300ml",
    price: 12.1,
    description:
      "Açaí super cremoso de 300ml com direito a cobertura e 2 adicionais!",
    image: acai300ml,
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
    id: "acai-400-3-adicionais",
    name: "Açaí 400ml - 3 Adicionais + Cobertura",
    category: "acai",
    size: "400ml",
    price: 15.2,
    description:
      "Açaí super cremoso de 400ml com direito a cobertura e 3 adicionais!",
    image: acai400ml,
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
    id: "acai-500-4-adicionais",
    name: "Açaí 500ml - 4 Adicionais + Cobertura",
    category: "acai",
    size: "500ml",
    price: 19,
    description:
      "Açaí super cremoso de 500ml com direito a cobertura e 4 adicionais!",
    image: acai500ml,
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
    id: "acai-600-5-adicionais",
    name: "Açaí 600ml - 5 Adicionais + Cobertura",
    category: "acai",
    size: "600ml",
    price: 23.4,
    description:
      "Açaí super cremoso de 600ml com direito a cobertura e 5 adicionais!",
    image: acai600ml,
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
    id: "acai-700-6-adicionais",
    name: "Açaí 700ml - 6 Adicionais + Cobertura",
    category: "acai",
    size: "700ml",
    price: 28,
    description:
      "Açaí super cremoso de 700ml com direito a cobertura e 6 adicionais!",
    image: acai700ml,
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
    id: "acai-1l-7-adicionais",
    name: "Açaí 1L - 7 Adicionais + Cobertura",
    category: "acai",
    size: "1L",
    price: 42,
    description:
      "Açaí super cremoso de 1 litro com direito a cobertura e 7 adicionais!",
    image: acai1000ml,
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

  // Categoria milkshake
  {
    id: "milkshake-300",
    name: "Milkshake 300ml",
    category: "milkshake",
    size: "300ml",
    price: 13,
    description: "Milkshake mega cremoso de 300ml.",
    image: mlk3,
    sabores: [
      "OVO MALTINE",
      "MORANGO",
      "CHOCOLATE",
      "COOKIES",
      "NINHO",
      "PAÇOQUITA",
    ],
    coberturas: [
      "COBERTURA DE MORANGO",
      "COBERTURA DE CHOCOLATE",
      "COBERTURA DE MARACUJÁ",
      "COBERTURA DE MENTA",
      "COBERTURA DE DOCE DE LEITE",
      "COBERTURA DE UVA",
      "COBERTURA DE KIWI",
    ],
  },
  {
    id: "milkshake-400",
    name: "Milkshake 400ml",
    category: "milkshake",
    size: "400ml",
    price: 15,
    description: "Milkshake mega cremoso de 400ml.",
    image: mlk4,
    sabores: [
      "OVO MALTINE",
      "MORANGO",
      "CHOCOLATE",
      "COOKIES",
      "NINHO",
      "PAÇOQUITA",
    ],
    coberturas: [
      "COBERTURA DE MORANGO",
      "COBERTURA DE CHOCOLATE",
      "COBERTURA DE MARACUJÁ",
      "COBERTURA DE MENTA",
      "COBERTURA DE DOCE DE LEITE",
      "COBERTURA DE UVA",
      "COBERTURA DE KIWI",
    ],
  },
  {
    id: "milkshake-500",
    name: "Milkshake 500ml",
    category: "milkshake",
    size: "500ml",
    price: 17,
    description: "Milkshake mega cremoso de 500ml.",
    image: mlk5,
    sabores: [
      "OVO MALTINE",
      "MORANGO",
      "CHOCOLATE",
      "COOKIES",
      "NINHO",
      "PAÇOQUITA",
    ],
    coberturas: [
      "COBERTURA DE MORANGO",
      "COBERTURA DE CHOCOLATE",
      "COBERTURA DE MARACUJÁ",
      "COBERTURA DE MENTA",
      "COBERTURA DE DOCE DE LEITE",
      "COBERTURA DE UVA",
      "COBERTURA DE KIWI",
    ],
  },
  // Categoria gelatos
  {
    id: "gelato-200",
    name: "Gelato 200g - 2 Sabores + 2 Adicionais",
    category: "gelatos",
    size: "200g",
    price: 11,
    description:
      "Gelato saboroso de 200g com direito a 2 sabores + 2 adicionais.",
    image: gelato200ml,
    adicionais: [
      "CREME DE COOKIES",
      "BEIJINHO",
      "CEREJA",
      "MORANGO",
      "KIWI",
      "BANANA",
      "MORANGO EM CALDAS",
      "JUJUBA",
      "CASQUINHA",
      "CREME DE AVELÃ",
      "AMORA FINE",
      "BANANA FINE",
      "MARSHMALLOW",
      "OVO MALTINE",
      "GOTAS DE CHOCOLATE",
      "CREME DE PISTACHE",
      "CREME DE NINHO",
      "CREME DE CUPUAÇU",
      "AMENDOIM TRITURADO",
      "CREME DE CHOCOLATE",
      "CREME DE MORANGO",
      "NESTON",
      "FARINHA LACTEA",
      "PAÇOQUITA",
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
      "CHOCOBALL BRANCO",
      "DENTADURA FINI",
      "LEITE CONDENSADO",
      "COBERTURA DE MORANGO",
      "COBERTURA DE CHOCOLATE",
      "COBERTURA DE TUTTI FRUIT",
      "COBERTURA DE MARACUJÁ",
      "COBERTURA DE MENTA",
      "COBERTURA DE DOCE DE LEITE",
      "COBERTURA DE UVA",
      "COBERTURA FINI BANANA",
      "COBERTURA FINI DENTADURA",
      "COBERTURA FINI BEIJOS",
    ],
    sabores: [
      "NINHO TRUFADO",
      "COOKIES",
      "UNICÓRNIO",
      "BROWNIE",
      "PISTACHE",
      "FLOCOS",
      "OREO",
      "MENTA",
      "TRUFADO",
      "MORANGO",
      "NUTELLA",
      "SENSAÇÃO",
    ],
  },

  {
    id: "gelato-300",
    name: "Gelato 300g - 3 Sabores + 3 Adicionais",
    category: "gelatos",
    size: "300g",
    price: 14.9,
    description:
      "Gelato saboroso de 300g com direito a 3 sabores + 3 adicionais.",
    image: gelato300ml,
    adicionais: [
      /* pode reutilizar exatamente a mesma lista acima */
    ],
    sabores: [
      "NINHO TRUFADO",
      "COOKIES",
      "UNICÓRNIO",
      "BROWNIE",
      "PISTACHE",
      "FLOCOS",
      "OREO",
      "MENTA",
      "TRUFADO",
      "MORANGO",
      "NUTELLA",
      "SENSAÇÃO",
    ],
  },

  {
    id: "gelato-400",
    name: "Gelato 400g - 3 Sabores + 3 Adicionais",
    category: "gelatos",
    size: "400g",
    price: 18.9,
    description:
      "Gelato saboroso de 400g com direito a 3 sabores + 3 adicionais.",
    image: gelato400ml,
    adicionais: [
      /* mesma lista */
    ],
    sabores: [
      /* mesma lista */
    ],
  },

  {
    id: "gelato-500",
    name: "Gelato 500g - 4 Sabores + 4 Adicionais",
    category: "gelatos",
    size: "500g",
    price: 23.9,
    description:
      "Gelato saboroso de 500g com direito a 4 sabores + 4 adicionais.",
    image: gelato500ml,
    adicionais: [
      /* mesma lista */
    ],
    sabores: [
      /* mesma lista */
    ],
  },

  {
    id: "gelato-600",
    name: "Gelato 600g - 4 Sabores + 5 Adicionais",
    category: "gelatos",
    size: "600g",
    price: 28.5,
    description:
      "Gelato saboroso de 600g com direito a 4 sabores + 5 adicionais.",
    image: gelato600ml,
    adicionais: [
      /* mesma lista */
    ],
    sabores: [
      /* mesma lista */
    ],
  },

  {
    id: "gelato-900",
    name: "Gelato 900g - 4 Sabores + 6 Adicionais",
    category: "gelatos",
    size: "900g",
    price: 41.1,
    description:
      "Gelato saboroso de 900g com direito a 4 sabores + 6 adicionais.",
    image: gelato900ml,
    adicionais: [
      /* mesma lista */
    ],
    sabores: [
      /* mesma lista */
    ],
  },
];

export const WHATSAPP_NUMBER = "5585921918622";
