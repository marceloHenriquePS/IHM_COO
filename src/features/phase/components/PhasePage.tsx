// PhasePage.tsx
import { Suspense, useState } from "react";
import { Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getPhase, positionOf } from "@/shared/data/modules";
import { useProgress } from "@/shared/hooks/useProgress";
import { STEP_TYPES } from "../stepType";
import { useFeedback } from "../hooks/useFeedback";
import { PhaseHeader } from "./PhaseHeader/PhaseHeader";
import type { Phase } from "@/shared/data/modules";
import "./PhasePage.css";
import { BACKGROUNDS } from "@/shared/data/backgrounds";
import { SuccessModal } from "@/shared/components/SuccessModal/SuccessModal";

interface PhaseStepProps {
    moduleId: number;
    phase: Phase;
    stepIndex: number;
}

export function PhasePage() {
    const [searchParams] = useSearchParams();
    const { moduleId, phaseId } = useParams();
    const { isPhaseUnlocked } = useProgress();

    const phase = getPhase(Number(moduleId), Number(phaseId));
    const stepIndex = Math.max(0, Number(searchParams.get("step") ?? 0) || 0);

    if (!phase || !isPhaseUnlocked(Number(moduleId), Number(phaseId))) {
        return <Navigate to={`/modules/${moduleId}`} replace />;
    }

    if (!phase.steps[stepIndex]) {
        return <Navigate to={`/modules/${moduleId}`} replace />;
    }

    return (
        <PhaseStep
            key={`${moduleId}-${phaseId}-${stepIndex}`}
            moduleId={Number(moduleId)}
            phase={phase}
            stepIndex={stepIndex}
        />
    );
}

function PhaseStep({ moduleId, phase, stepIndex }: PhaseStepProps) {
    const navigate = useNavigate();

    const [done, setDone] = useState(false);
    const [, setSearchParams] = useSearchParams();
    const [showCityMessage, setShowCityMessage] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const { showFeedback, clearFeedback } = useFeedback();
    const { testMode, progress, completePhase } = useProgress();

    const step = phase.steps[stepIndex];
    const isLast = stepIndex === phase.steps.length - 1;
    const Screen = STEP_TYPES[step.type];

    function handleComplete() {
        setDone(true);

        if (isLast) {
            const currentPosition = positionOf(progress.moduleId, progress.phaseId);
            const completedPosition = positionOf(moduleId, phase.id);

            const isFirstCompletion =
                !testMode &&
                !progress.completed &&
                currentPosition === completedPosition;

            const cityChanged = BACKGROUNDS.some(
                (milestone) =>
                    milestone.moduleId === moduleId &&
                    milestone.phaseId === phase.id &&
                    milestone.notify === true
            );

            setShowCityMessage(isFirstCompletion && cityChanged);

            completePhase(moduleId, phase.id);
            setShowSuccessModal(true);
        }
    }

    function handleContinue() {
        if (isLast) return

        setDone(false);
        setSearchParams({ step: String(stepIndex + 1) });
    }

    return (
        <main className="phase-page">
            <div className="phase-intro">
                <PhaseHeader heading={phase.title} instructions={step.instructions} />
            </div>

            <Suspense fallback={<div>Carregando desafio...</div>}>
                <Screen
                    step={step}
                    stepIndex={stepIndex}
                    locked={done}
                    hideContinue={isLast}
                    continueLabel="Avançar"
                    onComplete={handleComplete}
                    onContinue={handleContinue}
                    showFeedback={showFeedback}
                    showCityMessage={showCityMessage}
                    clearFeedback={clearFeedback}
                />
            </Suspense>

            <SuccessModal
                open={showSuccessModal}
                message="Muito bem! Você concluiu esta fase."
                showCityMessage={showCityMessage}
                onGoHome={() => navigate("/home")}
                onGoToPhases={() => navigate(`/modules/${moduleId}`)}
            />
        </main>
    );
}