import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import './Journal.css';

const CATEGORY_ORDER = ['Exposition', 'Atelier', 'Vernissage', 'Événement', 'Projet', 'Article'];

const Journal = () => {
    const { t } = useLanguage();
    const copy = t.news;
    const { publishedActivities } = useContent();
    const stories = publishedActivities;
    const [filter, setFilter] = useState('Tous');

    const label = (category) => copy.categories?.[category] || category || copy.categories?.Article || 'Article';
    const present = CATEGORY_ORDER.filter((category) => stories.some((story) => (story.category || 'Article') === category));
    const extras = [...new Set(stories.map((story) => story.category || 'Article'))].filter((category) => !CATEGORY_ORDER.includes(category));
    const categories = [...present, ...extras];
    const visible = stories.filter((story) => filter === 'Tous' || (story.category || 'Article') === filter);
    const [feature, ...rest] = visible;

    return (
        <main className="journal-page container">
            <header className="journal-intro">
                <p className="eyebrow">{copy.kicker}</p>
                <h1 className="serif">{copy.title}</h1>
                <p className="journal-lead">{copy.text}</p>
            </header>

            <div className="journal-filters" role="group" aria-label={copy.title}>
                <button
                    type="button"
                    className={filter === 'Tous' ? 'active' : ''}
                    aria-pressed={filter === 'Tous'}
                    onClick={() => setFilter('Tous')}
                >
                    {copy.all}
                </button>
                {categories.map((category) => (
                    <button
                        key={category}
                        type="button"
                        className={filter === category ? 'active' : ''}
                        aria-pressed={filter === category}
                        onClick={() => setFilter(category)}
                    >
                        {label(category)}
                    </button>
                ))}
            </div>

            {visible.length === 0 ? (
                <p className="journal-empty">{copy.empty}</p>
            ) : (
                <>
                    <Link to={`/journal/${feature.id}`} className="news-lead">
                        <img src={feature.image} alt="" />
                        <div className="news-lead-copy">
                            <div>
                                <p className="news-kicker">{label(feature.category)}</p>
                                <h2 className="serif">{feature.title}</h2>
                            </div>
                            <div>
                                {feature.excerpt && <p className="news-deck">{feature.excerpt}</p>}
                                <p className="news-byline">
                                    {feature.date}
                                    {feature.author ? ` · ${feature.author}` : ''}
                                </p>
                                <span className="news-read">{copy.read}</span>
                            </div>
                        </div>
                    </Link>

                    {rest.length > 0 && (
                        <section className="news-also" aria-label={copy.also}>
                            <h2>{copy.also}</h2>
                            <div>
                                {rest.map((story) => (
                                    <Link to={`/journal/${story.id}`} key={story.id} className="news-row">
                                        <img src={story.image} alt="" />
                                        <div>
                                            <p className="news-kicker">{label(story.category)}</p>
                                            <h3 className="serif">{story.title}</h3>
                                            {story.excerpt && <p className="news-row-deck">{story.excerpt}</p>}
                                            <p className="news-byline">{story.date}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}
                </>
            )}
        </main>
    );
};

export default Journal;
