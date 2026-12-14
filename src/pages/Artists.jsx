import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import './Artists.css';

const framePortrait = (img) => {
    if (!img?.naturalWidth) return;
    img.style.objectPosition = img.naturalWidth > img.naturalHeight ? '86% 38%' : 'center 18%';
};

const Artists = () => {
    const { t } = useLanguage();
    const copy = t.artists;
    const { publishedArtists } = useContent();
    const artists = publishedArtists;
    const [active, setActive] = useState(0);
    const shown = artists[active] || artists[0];

    return (
        <main className="artists-page container">
            <header className="artists-intro">
                <div>
                    <p className="eyebrow">{copy.kicker}</p>
                    <h1 className="serif">{copy.title}</h1>
                    <p className="artists-lead">{copy.text}</p>
                </div>
                <p className="artists-count">
                    <span className="serif">{String(artists.length).padStart(2, '0')}</span>
                    {artists.length > 1 ? copy.count : copy.countOne}
                </p>
            </header>

            {artists.length === 0 ? (
                <p className="artists-empty">{copy.loading}</p>
            ) : (
                <div className="studio">
                    <ol className="studio-roll">
                        {artists.map((artist, index) => (
                            <li key={artist.id} className={index === active ? 'is-active' : ''}>
                                <Link
                                    to={`/artist/${artist.id}`}
                                    onMouseEnter={() => setActive(index)}
                                    onFocus={() => setActive(index)}
                                >
                                    <img
                                        className="studio-inline"
                                        src={artist.portrait}
                                        alt=""
                                        ref={framePortrait}
                                        onLoad={(event) => framePortrait(event.currentTarget)}
                                    />
                                    <span className="studio-index">{String(index + 1).padStart(2, '0')}</span>
                                    <span className="studio-name serif">{artist.name}</span>
                                    {artist.role && <span className="studio-role">{artist.role}</span>}
                                    {artist.bio && <span className="studio-excerpt">{artist.bio}</span>}
                                </Link>
                            </li>
                        ))}
                    </ol>

                    {shown && (
                        <figure className="studio-stage" aria-hidden="true">
                            <div className="studio-mat">
                                <img
                                    key={shown.id}
                                    src={shown.portrait}
                                    alt=""
                                    ref={framePortrait}
                                    onLoad={(event) => framePortrait(event.currentTarget)}
                                />
                            </div>
                            <figcaption>
                                <span>{String(active + 1).padStart(2, '0')}</span>
                                <div>
                                    <strong className="serif">{shown.name}</strong>
                                    {shown.specialty && <em>{shown.specialty}</em>}
                                </div>
                            </figcaption>
                        </figure>
                    )}
                </div>
            )}
        </main>
    );
};

export default Artists;
