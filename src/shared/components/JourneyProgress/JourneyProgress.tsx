
import { useProgress } from "@/shared/hooks/useProgress";
import { positionOf } from "@/shared/data/modules";
import "./JourneyProgress.css";

interface JourneyProgressProps {
    variant?: "default" | "light"
}

export function JourneyProgress( {variant = "default"} : JourneyProgressProps )  {
    const { progress } = useProgress();

    const TOTAL_PHASES = 25;
    const currentPosition = positionOf(
        progress.moduleId,
        progress.phaseId
    );

    const completedPhases = currentPosition - 1;

    const progressPercentage = progress.completed
        ? 100
        : Math.min(100, (completedPhases / TOTAL_PHASES) * 100);

    const percent = Math.round(progressPercentage);

    return (
        <div className={`journey-progress ${variant === "light" ? "journey-progress-light" : "" }`}>
            <div
                className="journey-progress-track"
                role="progressbar"
                aria-label="Progresso da jornada"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
            >
                <div
                    className="journey-progress-fill"
                    style={{ width: `${progressPercentage}%` }}
                />
            </div>

            <span className="journey-progress-label">
                {percent}%
            </span>
        </div>
    );
}
