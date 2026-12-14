import React, { useState } from 'react';
import { Search, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { artworks as localArtworks } from '../data/mockData';
import { useContent } from '../contexts/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import Lightbox from '../components/ui/Lightbox';
import './Gallery.css';

const FullGallery = () => {
    const { t } = useLanguage();
    const copy = t.gallery;
    const { publishedArtworks } = useContent();
    const artworks = publishedArtworks.length ? publishedArtworks : localArtworks;

    const [filter, setFilter] = useState('Tous');
    const [searchTerm, setSearchTerm] = useState('');
    const [lightbox, setLightbox] = useState(null);
    const themes = ['Tous', ...new Set(artworks.map((art) => art.category || art.theme).filter(Boolean))];

    const filteredArt = artworks.filter(art => {
        const matchesTheme = filter === 'Tous' || (art.category || art.theme) === filter;
        const matchesSearch = (art.title?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
            (art.artist?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
            (art.technique?.toLowerCase() || "").includes(searchTerm.toLowerCase());
        return matchesTheme && matchesSearch;
    });

    const themeLabel = (theme) => (theme === 'Tous' ? copy.all : theme);

    return (
        <div className="gallery-page container animate-fade">
            <header className="gallery-header">
                <p className="eyebrow">{copy.kicker}</p>
                <h1 className="serif">{copy.title}</h1>
                <p>{copy.text}</p>

                <div className="search-and-filter">
                    <div className="search-box glass">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder={copy.search}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="filter-bar">
                        {themes.map(theme => (
                            <button
                                key={theme}
                                className={`filter-btn ${filter === theme ? 'active' : ''}`}
                                onClick={() => setFilter(theme)}
                            >
                                {themeLabel(theme)}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            {filteredArt.length === 0 ? (
                <p className="gallery-status">{copy.empty}</p>
            ) : (
                <div className="artwork-grid">
                    {filteredArt.map(art => (
                        <article key={art.id} className="artwork-card">
                            <div className="artwork-image-wrapper">
                                <img src={art.image} alt={art.title} loading="lazy" />
                                <div className="artwork-overlay">
                                    <button type="button" className="btn-view" onClick={() => setLightbox(art)}>
                                        <Maximize2 size={14} /> {copy.expand}
                                    </button>
                                    <Link to={`/artwork/${art.id}`} className="btn-view btn-view-ghost">{copy.view}</Link>
                                </div>
                            </div>
                                <div className="artwork-info">
                                    <p className="artist-name">{art.artist}</p>
                                    <h3 className="serif"><Link to={`/artwork/${art.id}`}>{art.title}</Link></h3>
                                <div className="artwork-meta">
                                    <span>{art.technique}</span>
                                    <span>{art.dimensions}</span>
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
