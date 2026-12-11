import "./LearningJourney.css";
import { MODULES, positionOf } from "@/shared/data/modules";
import { ModuleCard } from "../ModuleCard/ModuleCard";
import { useProgress } from "@/shared/hooks/useProgress";
import { useNavigate } from "react-router-dom";

export function LearningJourney() {
  const { progress, isModuleUnlocked } = useProgress();
  const navigate = useNavigate();

  const TOTAL_PHASES = 25;
  const currentPosition = positionOf(progress.moduleId, progress.phaseId);
  const completedPhases = currentPosition - 1;

  const progressPercentage = progress.completed
    ? 100
    : Math.min(100, (completedPhases / TOTAL_PHASES) * 100);

  const percent = Math.round(progressPercentage);

  return (
    <section className="learning-journey" >
      <div className="learning-journey-track">
        {MODULES.map((module) => (
          <ModuleCard
            key={module.id}
            module={module}
            unlocked={isModuleUnlocked(module.id)}
            onStart={(id) => navigate(`/modules/${id}`)}
          />
        ))}
      </div>

      <div className="journey-progress">
        <div
          className="journey-progress-track"
          role="progressbar"
          aria-label="Evolução da cidade"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="journey-progress-fill"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <span className="journey-progress-label">{percent}%</span>
      </div>
    </section>
  );
}