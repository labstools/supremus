import { Clock } from 'lucide-react';
import { getStoreStatus } from '@/data/storeConfig';
import { cn } from '@/lib/utils';

export function StoreStatus() {
  const { isOpen, message } = getStoreStatus();
  
  return (
    <div className="flex items-center gap-2 text-sm">
      <Clock className={cn("w-4 h-4", isOpen ? "text-whatsapp" : "text-destructive")} />
      <span className={cn(
        "font-medium",
        isOpen ? "text-whatsapp" : "text-destructive"
      )}>
        {message}
      </span>
    </div>
  );
}
