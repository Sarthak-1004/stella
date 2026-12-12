import { Check, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Toast() {
  const { toastMessage, dismissToast, navigate } = useStore();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-6 left-4 z-40 max-w-sm rounded-full bg-charcoal-black text-on-primary px-4 py-2.5 shadow-lg border border-outline-variant/40 flex items-center gap-3"
    >
      <Check className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      <span className="font-body text-xs font-medium truncate">{toastMessage}</span>
      <button
        type="button"
        onClick={() => {
          dismissToast();
          navigate('cart');
        }}
        className="font-label text-xs font-semibold text-terracotta-soft hover:underline whitespace-nowrap shrink-0"
      >
        View Bag
      </button>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="text-surface-container hover:text-on-primary"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
