import React, { useState } from 'react';
import { Search, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { artworks as localArtworks } from '../data/mockData';
import { useContent } from '../contexts/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { materialFilters, matchesMaterial } from '../services/materials';
import Lightbox from '../components/ui/Lightbox';
import './Gallery.css';

const FullGallery = () => {
    const { t, lang } = useLanguage();
    const copy = t.gallery;
    const { publishedArtworks } = useContent();
    const artworks = publishedArtworks.length ? publishedArtworks : localArtworks;

    const [filter, setFilter] = useState('tous');
    const [searchTerm, setSearchTerm] = useState('');
    const [lightbox, setLightbox] = useState(null);
    const materials = materialFilters(artworks, lang);

    const filteredArt = artworks.filter((art) => {
        const query = searchTerm.toLowerCase();
        const matchesSearch = !query || [art.title, art.artist, art.technique]
            .some((value) => String(value || '').toLowerCase().includes(query));
        return matchesMaterial(art.technique, filter) && matchesSearch;
    });

    return (
        <div className="gallery-page container animate-fade">
            <header className="gallery-header">
                <div className="gallery-intro">
                    <div>
                        <p className="eyebrow">{copy.kicker}</p>
                        <h1 className="serif">{copy.title}</h1>
                    </div>
                    <p className="gallery-lead">{copy.text}</p>
                </div>
            </header>

            <div className="gallery-tools">
                <p className="wall-filter-label" id="gallery-material">{copy.material}</p>
                <div className="wall-filter-list" role="group" aria-labelledby="gallery-material">
                        <button
                            type="button"
                            className={filter === 'tous' ? 'active' : ''}
                            aria-pressed={filter === 'tous'}
                            onClick={() => setFilter('tous')}
                        >
                            {copy.all}
                        </button>
                        {materials.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                className={filter === item.id ? 'active' : ''}
                                aria-pressed={filter === item.id}
                                onClick={() => setFilter(item.id)}
                            >
                                {item.label}
                            </button>
                        ))}
                </div>
                <label className="gallery-search">
                    <Search size={16} aria-hidden="true" />
                    <input
                        type="search"
                        placeholder={copy.search}
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                    />
                </label>
            </div>

            {filteredArt.length === 0 ? (
                <p className="gallery-status">{copy.empty}</p>
            ) : (
                <div className="hanging">
                    {filteredArt.map((art, index) => (
                        <article key={art.id} className="hanging-piece">
                            <figure className="hanging-frame">
                                <Link to={`/artwork/${art.id}`}>
                                    <img src={art.image} alt={art.title} loading="lazy" />
                                </Link>
                                <button
                                    type="button"
                                    className="hanging-expand"
                                    aria-label={copy.expand}
                                    onClick={() => setLightbox(art)}
                                >
                                    <Maximize2 size={14} />
                                </button>
                            </figure>
                            <div className="hanging-label">
                                <span className="hanging-index">{String(index + 1).padStart(2, '0')}</span>
                                <div>
                                    <p>{art.artist}</p>
                                    <h2 className="serif"><Link to={`/artwork/${art.id}`}>{art.title}</Link></h2>
                                    <span>{art.technique}</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            {lightbox && (
                <Lightbox src={lightbox.image} alt={lightbox.title} onClose={() => setLightbox(null)} />
            )}
        </div>
    );
};

export default FullGallery;
