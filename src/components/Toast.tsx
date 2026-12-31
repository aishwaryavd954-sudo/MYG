import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Toast() {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100%-2.5rem)]" role="status" aria-live="polite">
      <div className="bg-[#0B162C] text-white rounded-lg shadow-xl border border-slate-700 px-4 py-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-5 h-5 rounded-full bg-[#2563EB] inline-flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 text-white" />
          </span>
          <span className="text-sm leading-snug truncate">{toast.message}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {toast.actionLabel && toast.actionHref && (
            <Link
              to={toast.actionHref}
              onClick={dismissToast}
              className="text-xs font-semibold text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap"
            >
              {toast.actionLabel}
            </Link>
          )}
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
