import { useLanguage } from '../context/LanguageContext';
import { useContent } from '../contexts/ContentContext';
import './About.css';

const lines = (value) => String(value || '').split('\n').map((line) => line.trim()).filter(Boolean);

const About = () => {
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
        <main className="about-page">
            <header className="about-hero container">
                <p className="eyebrow">{copy.kicker}</p>
                <h1 className="serif">{copy.title}</h1>
            </header>

            <section className="about-block container">
                <div className="about-grid">
                    <article>
                        <h2 className="serif">{copy.history}</h2>
                        <p>{history}</p>
                    </article>
                    <div className="about-side">
                        <article>
                            <h2 className="serif">{copy.vision}</h2>
                            <p>{vision}</p>
                        </article>
                        <article>
                            <h2 className="serif">{copy.mission}</h2>
                            <p>{mission}</p>
                        </article>
                    </div>
                </div>
            </section>

            <section className="about-contrast">
                <div className="container about-lists">
                    <article>
                        <h2 className="serif">{copy.values}</h2>
                        <ul>
                            {values.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </article>
                    <article>
                        <h2 className="serif">{copy.objectives}</h2>
                        <ul>
                            {objectives.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </article>
                </div>
            </section>

            <section className="about-block container about-engagement">
                <h2 className="serif">{copy.engagement}</h2>
                <p>{engagement}</p>
            </section>
        </main>
    );
};

export default About;
