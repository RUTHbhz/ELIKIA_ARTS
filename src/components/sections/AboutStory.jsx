import { useLanguage } from '../../context/LanguageContext';
import { useContent } from '../../contexts/ContentContext';
import './AboutStory.css';

const lines = (value) => String(value || '').split('\n').map((line) => line.trim()).filter(Boolean);

const AboutStory = () => {
    const { t } = useLanguage();
    const { settings: site } = useContent();
    const copy = t.about;

    const history = site?.aboutHistory || copy.historyText;
    const vision = site?.aboutVision || copy.visionText;
    const mission = site?.aboutMission || copy.missionText;
    const values = lines(site?.aboutValues || copy.valuesText);
    const objectives = lines(site?.aboutObjectives || copy.objectivesText);
    const engagement = site?.aboutEngagement || copy.engagementText;

    return (
        <div className="atelier">
            <section className="atelier-history">
                <div className="container atelier-history-grid">
                    <span className="atelier-index" aria-hidden="true">01</span>
                    <div>
                        <p className="atelier-kicker">{copy.history}</p>
                        <p className="atelier-lead serif">{history}</p>
                    </div>
                </div>
            </section>

            <section className="atelier-pair">
                <div className="container atelier-pair-grid">
                    <article className="atelier-card">
                        <span className="atelier-num" aria-hidden="true">02</span>
                        <h2 className="serif">{copy.vision}</h2>
                        <p>{vision}</p>
                    </article>
                    <article className="atelier-card">
                        <span className="atelier-num" aria-hidden="true">03</span>
                        <h2 className="serif">{copy.mission}</h2>
                        <p>{mission}</p>
                    </article>
                </div>
            </section>

            <section className="atelier-band">
                <div className="container atelier-band-grid">
                    <article>
                        <h2 className="serif">{copy.values}</h2>
                        <ol>
                            {values.map((item) => <li key={item}>{item}</li>)}
                        </ol>
                    </article>
                    <article>
                        <h2 className="serif">{copy.objectives}</h2>
                        <ol>
                            {objectives.map((item) => <li key={item}>{item}</li>)}
                        </ol>
                    </article>
                </div>
            </section>

            <section className="atelier-close">
                <div className="container">
                    <p className="atelier-kicker">{copy.engagement}</p>
                    <p className="atelier-vow serif">{engagement}</p>
                </div>
            </section>
        </div>
    );
};

export default AboutStory;
