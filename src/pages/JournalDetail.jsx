import { useParams, Link } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import './JournalDetail.css';

const JournalDetail = () => {
    const { id } = useParams();
    const { t } = useLanguage();
    const copy = t.news;
    const { publishedActivities } = useContent();
    const story = publishedActivities.find((item) => String(item.id) === String(id));

    if (!story) {
        return (
            <div className="journal-missing container">
                <p>{copy.missing}</p>
                <Link to="/journal">{copy.back}</Link>
            </div>
        );
    }

    const label = (category) => copy.categories?.[category] || category || copy.categories?.Article;
    const category = label(story.category);
    const paragraphs = String(story.content || '')
        .split(/\n\s*\n/)
        .map((part) => part.trim())
        .filter(Boolean);
    const related = publishedActivities
        .filter((item) => String(item.id) !== String(story.id))
        .slice(0, 3);

    return (
        <article className="journal-detail-page">
            <Link to="/journal" className="article-back">{copy.back}</Link>

            <header className="article-title">
                <p className="article-kicker">{category}</p>
                <h1 className="serif">{story.title}</h1>
                {story.excerpt && <p className="article-lead">{story.excerpt}</p>}
                <p className="article-meta">
                    {story.author ? <span>{story.author}</span> : null}
                    {story.date ? <time>{story.date}</time> : null}
                </p>
            </header>

            {story.image && (
                <figure className="article-figure">
                    <img src={story.image} alt="" />
                </figure>
            )}

            {paragraphs.length > 0 && (
                <div className="article-body">
                    {paragraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                    ))}
                </div>
            )}

            {related.length > 0 && (
                <section className="article-related" aria-label={copy.related}>
                    <h2>{copy.related}</h2>
                    {related.map((item) => (
                        <Link to={`/journal/${item.id}`} key={item.id} className="article-related-row">
                            <img src={item.image} alt="" />
                            <div>
                                <p>{label(item.category)}</p>
                                <h3 className="serif">{item.title}</h3>
                                <time>{item.date}</time>
                            </div>
                        </Link>
                    ))}
                </section>
            )}
        </article>
    );
};

export default JournalDetail;
