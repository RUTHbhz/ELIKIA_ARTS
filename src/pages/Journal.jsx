import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import './Journal.css';

const CATEGORIES = ['Tous', 'Exposition', 'Atelier', 'Vernissage', 'Événement', 'Projet', 'Article'];

const Journal = () => {
    const { t } = useLanguage();
    const copy = t.news;
    const { publishedActivities } = useContent();
    const stories = publishedActivities;
    const [filter, setFilter] = useState('Tous');

    const visible = stories.filter((story) => filter === 'Tous' || (story.category || 'Article') === filter);

    return (
        <div className="journal-page container" id="journal">
            <header className="journal-header">
                <p className="eyebrow">{copy.kicker}</p>
                <h1 className="serif">{copy.title}</h1>
                <p>{copy.text}</p>
                <div className="filter-bar journal-filters">
                    {CATEGORIES.map((category) => (
                        <button
                            key={category}
                            type="button"
                            className={`filter-btn ${filter === category ? 'active' : ''}`}
                            onClick={() => setFilter(category)}
                        >
                            {category === 'Tous' ? copy.all : category}
                        </button>
                    ))}
                </div>
            </header>

            {visible.length === 0 ? (
                <p>{copy.empty}</p>
            ) : (
                <div className="stories-grid">
                    {visible.map(story => (
                        <article key={story.id} className="story-card">
                            <div className="story-image-wrapper">
                                <img src={story.image} alt={story.title} />
                                <div className="story-date">{story.category || 'Article'} · {story.date}</div>
                            </div>
                            <div className="story-content">
                                <h3 className="serif">{story.title}</h3>
                                <p className="story-excerpt">{story.excerpt}</p>
                                <Link to={`/journal/${story.id}`} className="btn-text">
                                    {copy.read} →
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Journal;
