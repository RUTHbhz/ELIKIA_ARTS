import { useParams, Link } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import './JournalDetail.css';

const JournalDetail = () => {
    const { id } = useParams();
    const { t } = useLanguage();
    const { publishedActivities } = useContent();
    const story = publishedActivities.find((item) => String(item.id) === String(id));

    if (!story) return <div className="container"><p>{t.news.empty}</p></div>;

    return (
        <article className="journal-detail-page animate-fade">
            <header className="story-hero">
                <div className="story-hero-bg">
                    <img src={story.image} alt={story.title} />
                    <div className="story-hero-overlay"></div>
                </div>
                <div className="story-hero-content container">
                    <Link to="/journal" className="back-to-journal">← {t.news.back}</Link>
                    <div className="story-meta-top">
                        <span className="story-category">{story.category || 'Article'}</span>
                        <span className="story-date">{story.date}</span>
                    </div>
                    <h1 className="serif">{story.title}</h1>
                    <p className="story-author">{story.author}</p>
                </div>
            </header>

            <div className="story-body container">
                <div className="story-main-content">
                    <p>{story.content}</p>
                </div>
            </div>

            <footer className="story-footer container">
                <Link to="/journal" className="btn btn-secondary">{t.news.back}</Link>
            </footer>
        </article>
    );
};

export default JournalDetail;
