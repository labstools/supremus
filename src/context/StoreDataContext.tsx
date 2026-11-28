import React, { createContext, useContext, useEffect, useState } from "react";
import { collection, doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { products as staticProducts, categories as staticCategories, Product } from "@/data/products";
import { storeConfig as staticConfig } from "@/data/storeConfig";

export interface StoreConfig {
  name: string;
  whatsapp: string;
  instagram: string;
  phone: string;
  hours: { open: string; close: string };
  workingDays: number[];
  logoUrl: string;
  address: string;
  city: string;
  googleMapsEmbed: string;
  googleReview: string;
  copyright: string;
  bannerTitle: string;
  bannerTitleColor: string;
  bannerTitleHighlight: string;
  bannerTitleHighlightColor: string;
  bannerSubtitle: string;
  bannerSubtitleColor: string;
  bannerImageUrl: string;
  bannerMobileUrl: string;
  bannerGradientFrom: string;
  bannerGradientTo: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  order: number;
}

interface StoreDataContextType {
  config: StoreConfig;
  products: Product[];
  allProducts: Product[];
  categories: Category[];
  isOpen: boolean;
  storeStatusMessage: string;
  loading: boolean;
}

function timeToMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function computeIsOpen(config: StoreConfig): boolean {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const currentDay = now.getDay();
  const openMin = timeToMinutes(config.hours.open);
  const closeMin = timeToMinutes(config.hours.close);
  const isDayOpen = config.workingDays.includes(currentDay);
  const isHourOpen =
    openMin < closeMin
      ? currentMinutes >= openMin && currentMinutes < closeMin
      : currentMinutes >= openMin || currentMinutes < closeMin;
  return isDayOpen && isHourOpen;
}

const defaultConfig: StoreConfig = {
  name: staticConfig.name,
  whatsapp: staticConfig.contact.whatsapp,
  instagram: staticConfig.contact.instagram,
  phone: staticConfig.contact.phone,
  hours: staticConfig.hours,
  workingDays: staticConfig.workingDays,
  logoUrl: "",
  address: staticConfig.location.address,
  city: staticConfig.location.city,
  googleMapsEmbed: staticConfig.location.googleMapsEmbed,
  googleReview: staticConfig.contact.googleReview,
  copyright: staticConfig.copyright,
  bannerTitle: "O sabor que você ama,",
  bannerTitleColor: "#ffffff",
  bannerTitleHighlight: "no conforto da sua casa!",
  bannerTitleHighlightColor: "#a3e635",
  bannerSubtitle: "Açaí, sorvetes, milk-shakes e muito mais, pertinho de você.",
  bannerSubtitleColor: "#ffffffcc",
  bannerImageUrl: "",
  bannerMobileUrl: "",
  bannerGradientFrom: "#7e22ce",
  bannerGradientTo: "#a855f7",
};

const defaultCategories: Category[] = staticCategories.map((c, i) => ({
  id: c.id,
  name: c.name,
  icon: c.icon,
  order: i,
}));

const StoreDataContext = createContext<StoreDataContextType>({
  config: defaultConfig,
  products: staticProducts,
  allProducts: staticProducts,
  categories: defaultCategories,
  isOpen: false,
  storeStatusMessage: "",
  loading: true,
});

export function StoreDataProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<StoreConfig>(defaultConfig);
  const [products, setProducts] = useState<Product[]>(staticProducts);
  const [allProducts, setAllProducts] = useState<Product[]>(staticProducts);
  const [categories, setCategories] = useState<Category[]>(defaultCategories);
  const [loading, setLoading] = useState(true);
  const [configLoaded, setConfigLoaded] = useState(false);
  const [productsLoaded, setProductsLoaded] = useState(false);
  const [categoriesLoaded, setCategoriesLoaded] = useState(false);

  useEffect(() => {
    const unsubConfig = onSnapshot(
      doc(db, "config", "store"),
      (snap) => {
        if (snap.exists()) setConfig({ ...defaultConfig, ...snap.data() as StoreConfig });
        setConfigLoaded(true);
      },
      () => setConfigLoaded(true)
    );

    const unsubProducts = onSnapshot(
      collection(db, "products"),
      (snap) => {
        if (!snap.empty) {
          const fetched = snap.docs
            .map((d) => {
              const data = d.data();
              const staticProduct = staticProducts.find((p) => p.id === d.id);
              return {
                ...data,
                id: d.id,
                image: data.imageUrl || staticProduct?.image,
              } as Product;
            })
            .sort((a, b) => ((a as any).order ?? 0) - ((b as any).order ?? 0));
          setAllProducts(fetched);
          setProducts(fetched.filter((p) => (p as any).active !== false));
        }
        setProductsLoaded(true);
      },
      () => setProductsLoaded(true)
    );

    const unsubCategories = onSnapshot(
      collection(db, "categories"),
      (snap) => {
        if (!snap.empty) {
          const fetched = snap.docs
            .map((d) => ({ id: d.id, ...d.data() } as Category))
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
          setCategories(fetched);
        }
        setCategoriesLoaded(true);
      },
      () => setCategoriesLoaded(true)
    );

    return () => {
      unsubConfig();
      unsubProducts();
      unsubCategories();
    };
  }, []);

  useEffect(() => {
    if (configLoaded && productsLoaded && categoriesLoaded) setLoading(false);
  }, [configLoaded, productsLoaded, categoriesLoaded]);

  const isOpen = computeIsOpen(config);
  const storeStatusMessage = isOpen
    ? `Aberto até às ${config.hours.close}`
    : `Fechado • Abre às ${config.hours.open}`;

  return (
    <StoreDataContext.Provider
      value={{ config, products, allProducts, categories, isOpen, storeStatusMessage, loading }}
    >
      {children}
    </StoreDataContext.Provider>
  );
}

export function useStoreData() {
  return useContext(StoreDataContext);
}
