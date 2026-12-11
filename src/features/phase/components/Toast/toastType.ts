export type ToastType = "warning" | "error" | "success";

export interface Feedback {
    type: ToastType;
    text: string;
}

export interface ToastItem {
    id: number;
    type: ToastType;
    text: string;
    duration: number;
    restart: number;
    leaving: boolean;
}

export interface ToastApi {
    notify: (type: ToastType, text: string) => void;
    clear: () => void;
}