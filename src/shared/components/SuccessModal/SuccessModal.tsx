import { JourneyProgress } from "../JourneyProgress/JourneyProgress";
import { Modal } from "../Modal/Modal";
import "./SuccessModal.css";

type SuccessModalProps = {
    open: boolean;
    message?: string;
    onGoHome: () => void;
    showCityMessage?: boolean
    onGoToPhases: () => void;
};

export function SuccessModal({ open, message, showCityMessage = false, onGoHome, onGoToPhases }: SuccessModalProps) {
    return (
        <Modal
            title="Fase concluída!"
            icon={<span aria-hidden="true">✔</span>}
            open={open}
            dismissible={false}
            onClose={() => { }}
        >
            <div className="success-modal">
                {message &&
                    <p className="success-modal-text">{message}</p>
                }

                {showCityMessage && (
                    <p className="success-modal-city">
                        🌈 A cidade ganhou novas cores!
                        <br />
                        Volte ao menu inicial para conferir essa transformação.
                    </p>
                )}

                <div className="success-modal-progress">
                    <span>Sua evolução na jornada</span>
                    <JourneyProgress variant="light" />
                </div>

                <div className="success-modal-actions">
                    <button
                        type="button"
                        className="success-modal-button secondary"
                        onClick={onGoHome}
                    >
                        Voltar ao início
                    </button>

                    <button
                        type="button"
                        className="success-modal-button primary"
                        onClick={onGoToPhases}
                    >
                        Próxima Fase
                    </button>
                </div>
            </div>
        </Modal>
    );
}