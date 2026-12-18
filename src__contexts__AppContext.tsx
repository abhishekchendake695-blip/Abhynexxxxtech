import { AnimatePresence, motion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

/* ---------- theme ---------- */
type Theme = "light" | "dark";
export const initialTheme = (): Theme => (localStorage.getItem("abhynex-theme") as Theme | null) ?? "dark";
const ThemeCtx = createContext<{ theme: Theme; toggle: () => void }>({ theme: "light", toggle: () => {} });
export const useTheme = () => useContext(ThemeCtx);

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("abhynex-theme", theme);
  }, [theme]);
  return <ThemeCtx.Provider value={{ theme, toggle: () => setTheme((t) => (t === "dark" ? "light" : "dark")) }}>{children}</ThemeCtx.Provider>;
}

/* ---------- toasts ---------- */
type ToastKind = "success" | "error" | "info";
const ToastCtx = createContext<(message: string, kind?: ToastKind) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<{ id: number; message: string; kind: ToastKind }[]>([]);
  const id = useRef(0);
  const push = useCallback((message: string, kind: ToastKind = "info") => {
    const n = ++id.current;
    setItems((s) => [...s, { id: n, message, kind }]);
    setTimeout(() => setItems((s) => s.filter((t) => t.id !== n)), 5000);
  }, []);
  const tone = { success: "bg-emerald-600", error: "bg-red-600", info: "bg-slate-800" };
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2" role="status" aria-live="polite">
        <AnimatePresence>
          {items.map((t) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`rounded-xl px-4 py-3 text-sm text-white shadow-lg ${tone[t.kind]}`}>
              {t.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  );
}

export function AppProviders({ children }: { children: ReactNode }) {
  return <ThemeProvider><ToastProvider>{children}</ToastProvider></ThemeProvider>;
}
