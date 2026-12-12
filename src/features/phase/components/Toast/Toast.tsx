import { useCallback, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { ToastItem, ToastType } from "./toastType";
import { ToastContext } from "./toastConst";
import "./Toast.css";

const MAX_TOASTS = 3;
const BASE_MS = 5000;
const PER_CHAR_MS = 60;
const EXIT_MS = 200;

const ICONS: Record<ToastType, string> = { success: "✔", error: "✖", warning: "!" };

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const nextId = useRef(0);

    const dismiss = useCallback((id: number) => {
        setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)));

        window.setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, EXIT_MS);

    }, []);

    const notify = useCallback((type: ToastType, text: string) => {
        setToasts((prev) => {

            const existing = prev.find((t) => t.type === type && t.text === text && !t.leaving);

            if (existing) {
                return prev.map((t) =>
                    t.id === existing.id ? { ...t, restart: t.restart + 1 } : t
                );
            }

            const item: ToastItem = {
                id: nextId.current++,
                type,
                text,
                duration: BASE_MS + PER_CHAR_MS * text.length,
                restart: 0,
                leaving: false,
            };

            return [...prev.slice(-(MAX_TOASTS - 1)), item];
        });
    }, []);

    const clear = useCallback(() => setToasts([]), []);

    const api = useMemo(() => ({ notify, clear }), [notify, clear]);

    return (
        <ToastContext.Provider value={api}>
            {children}

            <div className="toast-area">
                {toasts.map((t) => (
                    <div
                        key={`${t.id}-${t.restart}`}
                        className={`toast toast-${t.type}${t.leaving ? " toast-leaving" : ""}`}
                        role={t.type === "error" ? "alert" : "status"}
                        style={{ "--toast-duration": `${t.duration}ms` } as CSSProperties}
                    >
                        <span className="toast-icon" aria-hidden="true">
                            {ICONS[t.type]}
                        </span>

                        <span className="toast-text">{t.text}</span>

                        <button
                            type="button"
                            className="toast-close"
                            aria-label="Fechar notificação"
                            onClick={() => dismiss(t.id)}
                        >
                            ×
                        </button>

                        <div className="toast-bar" onAnimationEnd={() => dismiss(t.id)} />
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}