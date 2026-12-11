import { CityBanner } from "./CityBanner/CityBanner";
import { LearningJourney } from "./LearningJourney/LearningJourney";
import "./Home.css"

export function Home() {
    return (
        <div className="home">
            <div className="home-stage">
                <CityBanner />
                <LearningJourney />
            </div>
        </div>
    );
}