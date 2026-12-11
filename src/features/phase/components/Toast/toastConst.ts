import { createContext } from "react";
import type { ToastApi } from "./toastType";

export const ToastContext = createContext<ToastApi | null>(null);
