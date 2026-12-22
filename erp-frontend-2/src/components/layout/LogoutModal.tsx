import { Loader2, LogOut, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface LogoutModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
}

export const LogoutModal = ({ open, onClose, onConfirm }: LogoutModalProps) => {
  const [loading, setLoading] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);

  // Esc bilan yopish, fokusni "Bekor qilish" tugmasiga qo'yish va body scrollni bloklash
  useEffect(() => {
    if (!open) return;

    cancelRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) onClose();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, loading, onClose]);

  if (!open) return null;

  const handleConfirm = async () => {
    try {
      setLoading(true);
      await onConfirm();
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="presentation"
    >
      {/* Fon */}
      <div
        aria-hidden="true"
        onClick={() => !loading && onClose()}
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm animate-[fade-in_150ms_ease-out]"
      />

      {/* Modal oynasi */}
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="logout-modal-title"
        aria-describedby="logout-modal-desc"
        className="relative w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl shadow-slate-900/20 ring-1 ring-slate-900/5 animate-[modal-in_180ms_cubic-bezier(0.16,1,0.3,1)]"
      >
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          aria-label="Yopish"
          className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:opacity-50"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="px-6 pt-7 pb-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 ring-8 ring-rose-50/50">
            <LogOut className="h-6 w-6 text-rose-600" />
          </div>

          <h3
            id="logout-modal-title"
            className="mt-5 text-lg font-bold tracking-tight text-slate-900"
          >
            Tizimdan chiqish
          </h3>
          <p
            id="logout-modal-desc"
            className="mt-1.5 text-sm leading-relaxed text-slate-500"
          >
            Haqiqatan ham tizimdan chiqmoqchimisiz? Qayta kirish uchun username
            va parolingizni kiritishingiz kerak bo&apos;ladi.
          </p>
        </div>

        <div className="flex gap-2.5 border-t border-slate-100 bg-slate-50/60 px-6 py-4">
          <button
            ref={cancelRef}
            type="button"
            onClick={onClose}
            disabled={loading}
            className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-500/10 disabled:opacity-60"
          >
            Bekor qilish
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={loading}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-rose-600/20 transition hover:bg-rose-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-600/25 disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Chiqilmoqda...
              </>
            ) : (
              "Ha, chiqish"
            )}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default LogoutModal;
