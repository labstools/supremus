import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface OptionGroupProps {
  title: string;
  items: string[];
  selected: string[];
  onToggle: (item: string) => void;
  min?: number;
  max?: number;
  required?: boolean;
  highlight?: boolean;
}

export function OptionGroup({
  title,
  items,
  selected,
  onToggle,
  min,
  max,
  required,
  highlight,
}: OptionGroupProps) {
  if (items.length === 0) return null;

  return (
    <div className="mb-6">
      <h3 className={cn(
        "font-semibold mb-2",
        highlight && "text-purple-600"
      )}>
        {title}

        {(min !== undefined || max !== undefined || required) && (
          <div className="text-xs text-gray-500 flex gap-2 mt-1">
            {min !== undefined && <span>(Min: {min})</span>}
            {max !== undefined && <span>(Max: {max})</span>}
            {required && <span className="text-red-500">Obrigatório</span>}
          </div>
        )}
      </h3>

      <div className="flex flex-col gap-2">
        {items.map((item) => {
          const isSelected = selected.includes(item);

          return (
            <button
              key={item}
              onClick={() => onToggle(item)}
              className={cn(
                "flex items-center justify-between p-3 rounded-lg border transition active:scale-[0.98]",
                isSelected
                  ? "border-purple-600 bg-[#F7F2FA]"
                  : "border-gray-300"
              )}
            >
              <span className="text-sm font-medium">{item}</span>
              {isSelected && (
                <Check className="w-4 h-4 text-purple-600" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
