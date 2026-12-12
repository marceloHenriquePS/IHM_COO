import "./ModuleCard.css";
import type { Module } from "../../../../shared/data/modules";
import lockIcon from "@/features/home/assets/lock.png"

interface ModuleCardProps {
  module: Module;
  unlocked: boolean;
  onStart?: (moduleId: number) => void;
}

export function ModuleCard({ module, unlocked, onStart }: ModuleCardProps) {
  const { id, subtitle } = module;

  return (
    <div className={`module-card ${unlocked ? "unlocked" : "locked"}`}>
      <button
        className="module-card-button"
        type="button"
        disabled={!unlocked}
        onClick={() => onStart?.(id)}
      >
        {unlocked ? (
          id
        ) : (
          <img src={lockIcon} alt="" className="module-card-lock" />
        )}
      </button>

      <span className="module-card-label">{subtitle}</span>
    </div>
  );
}