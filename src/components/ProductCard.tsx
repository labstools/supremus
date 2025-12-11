import { Product } from '@/data/products';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <div 
      className="bg-card rounded-lg border border-border p-4 flex justify-between items-start gap-4 animate-fade-in cursor-pointer hover:border-primary/50 transition-colors"
      onClick={() => onSelect(product)}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-semibold text-foreground">{product.name}</h3>
          <span className="px-2 py-0.5 bg-accent text-accent-foreground text-xs font-medium rounded-full">
            {product.size}
          </span>
        </div>
        {product.description && (
          <p className="text-sm text-muted-foreground mb-2">{product.description}</p>
        )}
        <p className="text-lg font-bold text-primary">
          R$ {product.price.toFixed(2).replace('.', ',')}
        </p>
      </div>
      
      <button
        onClick={(e) => {
          e.stopPropagation();
          onSelect(product);
        }}
        className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity"
      >
        <Plus className="w-5 h-5" />
      </button>
    </div>
  );
}
