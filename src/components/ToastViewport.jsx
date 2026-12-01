import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const TOAST_EVENT = 'portfolio:toast';

/**
 * Trigger a crisp Linear/Vercel tactile bottom-center toast notification from anywhere
 */
export function showToast(message) {
  if (typeof window === 'undefined' || !message) return;
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: { message } }));
}

export default function ToastViewport() {
  const { isDarkMode: dark } = useTheme();
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let timer;
    const onToast = (e) => {
      const msg = e.detail?.message;
      if (!msg) return;
      setToast({ id: Date.now(), message: msg });
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 2400);
    };

    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[10000] pointer-events-none px-4"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium border shadow-xl backdrop-blur-xl ${
              dark
                ? 'bg-zinc-900/95 border-zinc-700/80 text-zinc-100 shadow-black/40'
                : 'bg-zinc-950/95 border-zinc-800 text-white shadow-zinc-900/20'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-indigo-500 text-white flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 stroke-[3]" />
            </span>
            <span className="whitespace-nowrap">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
