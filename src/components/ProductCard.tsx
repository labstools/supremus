import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <div
      onClick={() => onSelect(product)}
      className="
        flex gap-4 p-4
        border border-border
        rounded-xl
        bg-white
        cursor-pointer
        transition-all
        hover:shadow-sm hover:border-primary/40
        active:scale-[0.98]
        items-stretch
      "
    >
      {/* IMAGEM PROFISSIONAL */}
      <div className="w-28 flex-shrink-0 relative overflow-hidden rounded-lg border bg-gray-100">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          // Fallback elegante se não houver imagem
          <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
            Sem imagem
          </div>
        )}
      </div>

      {/* CONTEÚDO */}
      <div className="flex-1 min-w-0 flex flex-col">
        <h3 className="font-semibold text-purple-700 text-sm leading-snug">
          {product.name}
        </h3>

        {product.description && (
          <p className="text-xs text-gray-600 mt-1 leading-snug">
            {product.description}
          </p>
        )}

        <div className="flex-1" />

        <p className="text-sm font-bold text-gray-900 mt-2">
          R$ {product.price.toFixed(2).replace(".", ",")}
        </p>
      </div>
    </div>
  );
}
