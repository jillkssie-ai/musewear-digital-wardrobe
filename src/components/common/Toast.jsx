import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-[#82917E] flex-shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />,
    info: <Info className="w-5 h-5 text-[#403A34] flex-shrink-0" />,
  };

  const borders = {
    success: 'border-[#82917E]/40',
    error: 'border-rose-300',
    info: 'border-[#E9DED2]',
  };

  return (
    <aside
      aria-label="Notification"
      className="fixed bottom-6 right-6 z-50 max-w-sm animate-fade-in"
    >
      <div
        className={`flex items-center gap-3 px-4 py-3 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border ${borders[toast.type] || borders.info}`}
      >
        {icons[toast.type] || icons.info}
        <p className="text-sm font-medium text-[#403A34] flex-1">
          {toast.message}
        </p>
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close notification"
            className="p-1 text-[#403A34]/50 hover:text-[#403A34] rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
}
