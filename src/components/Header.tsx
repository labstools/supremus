import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useStoreData } from '@/context/StoreDataContext';

interface HeaderProps {
  onCartClick: () => void;
}

export function Header({ onCartClick }: HeaderProps) {
  const { items } = useCart();
  const { config } = useStoreData();
  const itemCount = items.length;
  const logoSrc = config.logoUrl || "/acai.png";

  const [showImage, setShowImage] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      // Oculta quando passar de 40px (ajustável)
      setShowImage(window.scrollY < 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="container flex items-center justify-between h-16">
        
        {/* IMAGEM COM ANIMAÇÃO */}
        <div className="flex items-center gap-2">
          <img
            src={logoSrc}
            alt={config.name}
            className={`
              h-20 w-20 rounded-full transition-all duration-600
              ${showImage ? "opacity-100 scale-100 mt-10" : "opacity-0 scale-75 mt-0"}
            `}
          />
        </div>

        {/* BOTÃO DO CARRINHO */}
        <button
          onClick={onCartClick}
          className="relative p-2 rounded-lg bg-secondary hover:bg-accent transition-colors"
        >
          <ShoppingBag className="w-6 h-6 text-primary" />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </button>

      </div>
    </header>
  );
}
