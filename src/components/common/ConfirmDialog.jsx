import React, { useEffect } from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';

export default function ConfirmDialog({
  isOpen,
  title = 'Delete Clothing Item',
  message = 'Are you sure you want to delete this piece? This action cannot be undone.',
  item = null,
  confirmLabel = 'Delete Piece',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#403A34]/40 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#E9DED2] p-6 overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onCancel}
          aria-label="Close dialog"
          className="absolute top-5 right-5 p-2 rounded-full text-[#403A34]/60 hover:text-[#403A34] hover:bg-[#FAF8F5] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3.5 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-[#E9DED2]/60 flex items-center justify-center text-[#403A34]">
            <Trash2 className="w-5 h-5 text-[#403A34]" />
          </div>
          <div>
            <h3 id="confirm-dialog-title" className="font-serif text-2xl font-semibold text-[#403A34]">
              {title}
            </h3>
            <p className="text-xs text-[#82917E] tracking-wider uppercase font-medium">
              Wardrobe Management
            </p>
          </div>
        </div>

        {item && (
          <div className="flex items-center gap-3 p-3 my-4 bg-[#FAF8F5] rounded-2xl border border-[#E9DED2]/70">
            {item.image && (
              <img
                src={item.image}
                alt={item.name}
                className="w-14 h-14 object-cover rounded-xl bg-white border border-[#E9DED2]/60"
              />
            )}
            <div className="min-w-0 flex-1">
              <p className="font-serif text-base font-medium text-[#403A34] truncate">
                {item.name}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs px-2 py-0.5 rounded-full bg-white text-[#82917E] border border-[#E9DED2]/60 font-medium">
                  {item.category}
                </span>
                {item.color && (
                  <span className="text-xs text-[#675F56]">
                    • {item.color}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        <p className="text-sm text-[#675F56] leading-relaxed mb-6">
          {message}
        </p>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-full text-sm font-medium text-[#403A34] bg-[#FAF8F5] hover:bg-[#E9DED2]/50 border border-[#E9DED2] transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-full text-sm font-medium text-white bg-[#403A34] hover:bg-[#2A2521] shadow-md hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
