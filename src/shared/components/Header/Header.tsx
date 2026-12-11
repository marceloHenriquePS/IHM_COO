
import "./Header.css";
import logo from "@/shared/assets/logo-coo.png";
import homeIcon from "@/shared/assets/house-icon.png";
import soundOffIcon from "@/shared/assets/sound-off-icon.png";
import soundOnIcon from "@/shared/assets/sound-on-icon.png";
import { useState } from "react";

interface HeaderProps {
    onHelpClick?: () => void;
    onHomeClick?: () => void;
    muted?: boolean;
    volume?: number;
    onToggleMute?: () => void;
    onVolumeChange?: (volume: number) => void;
    showTestMode?: boolean;
    testMode?: boolean;
    onToggleTestMode?: () => void;
}

export function Header({ onHelpClick, onHomeClick, muted, volume, onToggleMute, onVolumeChange, showTestMode, testMode, onToggleTestMode }: HeaderProps) {
    const [showVolume, setShowVolume] = useState(false);

    return (
        <header className="app-header">
            <div className="header-brand">
                <div className="header-logo">
                    <img src={logo} alt="Logo COO" className="header-logo-image" />
                </div>

                <h1>COO - Cidade Orientada a Objetos</h1>
            </div>

            <div className="header-actions">
                {showTestMode && onToggleTestMode && (
                    <button
                        className={`header-action ${testMode ? "test-mode-active" : "test-mode-inactive"}`}
                        type="button"
                        onClick={onToggleTestMode}
                        aria-pressed={testMode}
                    >
                        <span className="header-action-icon">
                            {testMode ? "✓" : "X"}
                        </span>
                        <span>Modo Teste</span>
                    </button>
                )}

                {onToggleMute && (
                    <div className="header-sound">
                        <button
                            className="header-action"
                            type="button"
                            onClick={() => setShowVolume((prev) => !prev)}
                            aria-expanded={showVolume}
                            aria-label="Configurações de som"
                        >
                            <span className="header-action-icon">
                                <img
                                    src={muted ? soundOffIcon : soundOnIcon}
                                    alt=""
                                    className="header-action-image"
                                />
                            </span>
                            <span>Som</span>
                        </button>

                        {showVolume && (
                            <div className="header-volume">
                                <label htmlFor="music-volume">Volume da música</label>
                                <span>{Math.round((volume ?? 0.35) * 100)}%</span>
                                <input
                                    id="music-volume"
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={Math.round((volume ?? 0.35) * 100)}
                                    onChange={(e) => onVolumeChange?.(Number(e.target.value) / 100)}
                                />
                            </div>
                        )}
                    </div>
                )}

                <button className="header-action" type="button" onClick={onHelpClick}>
                    <span className="header-action-icon">?</span>
                    <span>Ajuda</span>
                </button>

                {onHomeClick && (
                    <button className="header-action" type="button" onClick={onHomeClick} aria-label="Início">
                        <span className="header-action-icon">
                            <img src={homeIcon} className="header-action-image" />
                        </span>
                        <span>Início</span>
                    </button>
                )}
            </div>
        </header>
    );
}
