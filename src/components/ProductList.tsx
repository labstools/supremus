import { Product } from '@/data/products';
import { useStoreData } from '@/context/StoreDataContext';
import { ProductCard } from './ProductCard';

interface ProductListProps {
  activeCategory: string;
  onProductSelect: (product: Product) => void;
}

export function ProductList({ activeCategory, onProductSelect }: ProductListProps) {
  const { products, categories } = useStoreData();
  const filteredProducts = products.filter(p => p.category === activeCategory);
  const categoryName = categories.find(c => c.id === activeCategory)?.name || '';

  return (
    <div className="container py-6">
      <h2 className="text-xl font-bold text-foreground mb-4">{categoryName}</h2>
      <div className="grid gap-3">
        {filteredProducts.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onSelect={onProductSelect}
          />
        ))}
      </div>
    </div>
  );
}
