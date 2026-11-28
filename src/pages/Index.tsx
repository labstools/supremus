import { useState } from 'react';
import { CartProvider } from '@/context/CartContext';
import { StoreDataProvider } from '@/context/StoreDataContext';
import { Header } from '@/components/Header';
import { HeroBanner } from '@/components/HeroBanner';
import { CategoryTabs } from '@/components/CategoryTabs';
import { ProductList } from '@/components/ProductList';
import { ProductModal } from '@/components/ProductModal';
import { Cart } from '@/components/cart/Cart';
import { Footer } from '@/components/Footer';
import { Product } from '@/data/products';

function StorePage() {
  const [activeCategory, setActiveCategory] = useState('acai');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header onCartClick={() => setIsCartOpen(true)} />
      <HeroBanner />
      <CategoryTabs 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory} 
      />
      <ProductList 
        activeCategory={activeCategory} 
        onProductSelect={setSelectedProduct}
      />
      
      <div className="flex-1" />
      <Footer />
      
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)}
          onOpenCart={() => setIsCartOpen(true)}
        />
      )}
      
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
    </div>
  );
}

const Index = () => {
  return (
    <StoreDataProvider>
      <CartProvider>
        <StorePage />
      </CartProvider>
    </StoreDataProvider>
  );
};

export default Index;
