import { useCallback, useEffect } from "react";
import { type Feedback } from "../components/Toast/toastType";
import { useToast } from "./useToast";

export function useFeedback() {
    const { notify, clear } = useToast();

    const showFeedback = useCallback(
        (next: Feedback) => notify(next.type, next.text),
        [notify]
    );

    const clearFeedback = useCallback(() => clear(), [clear]);

    useEffect(() => () => clear(), [clear]);

    return { showFeedback, clearFeedback };
}