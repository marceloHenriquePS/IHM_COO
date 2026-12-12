import { useProgress } from "@/shared/hooks/useProgress";
import { getBackground } from "@/shared/data/backgrounds";
import "./CityBanner.css";

export function CityBanner() {
    const { progress } = useProgress();
    const image = getBackground(progress);

    return (
        <section
            className="city-banner"
            style={{ "--city-background": `url("${image}")` } as React.CSSProperties}
        >
            <img
                src={image}
                alt="Ilustração da cidade"
                className="city-banner-image"
            />
        </section>
    );
}