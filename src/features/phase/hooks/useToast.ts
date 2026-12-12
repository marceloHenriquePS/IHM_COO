import { useContext } from "react";
import { ToastContext } from "../components/Toast/toastConst";
import type { ToastApi } from "../components/Toast/toastType";

export function useToast(): ToastApi {
    const ctx = useContext(ToastContext);
    if (!ctx) {
        throw new Error("useToast deve ser usado dentro de <ToastProvider>");
    }
    return ctx;
}