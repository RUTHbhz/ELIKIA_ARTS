import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import './ArtistProfile.css';

const framePortrait = (img) => {
    if (!img?.naturalWidth) return;
    img.style.objectPosition = img.naturalWidth > img.naturalHeight ? '86% 38%' : 'center 18%';
};

const ArtistProfile = () => {
    const { id } = useParams();
    const { t } = useLanguage();
    const copy = t.artists;
    const { artists, publishedArtworks } = useContent();
    const artist = artists.find((item) => String(item.id) === String(id));

    const artistWorks = useMemo(() =>
        publishedArtworks.filter((art) => String(art.artistId) === String(id) || art.artist === artist?.name),
        [publishedArtworks, id, artist?.name]
    );

    if (!artist) {
        return (
            <div className="artist-missing container">
                <p>{copy.missing}</p>
                <Link to="/artists">{copy.back}</Link>
            </div>
        );
    }

    const achievements = Array.isArray(artist.achievements)
        ? artist.achievements
        : (artist.achievements ? String(artist.achievements).split(',').map((item) => item.trim()).filter(Boolean) : []);

    const contacts = [
        artist.email && { href: `mailto:${artist.email}`, label: artist.email },
        artist.instagram && { href: artist.instagram, label: 'Instagram', external: true },
        artist.website && { href: artist.website, label: 'Site', external: true }
    ].filter(Boolean);

    return (
        <article className="artist-profile-page">
            <Link to="/artists" className="profile-back">{copy.back}</Link>

            <header className="monograph-title">
                <p className="eyebrow">{artist.role}</p>
                <h1 className="serif">{artist.name}</h1>
                {artist.specialty && <p className="monograph-matter">{artist.specialty}</p>}
            </header>

            <div className="monograph">
                <figure className="monograph-portrait">
                    <img
                        src={artist.portrait}
                        alt={artist.name}
                        ref={framePortrait}
                        onLoad={(event) => framePortrait(event.currentTarget)}
                    />
                </figure>

                <div className="monograph-copy">
                    {artist.vision && <blockquote className="serif">“{artist.vision}”</blockquote>}
                    {artist.bio && (
                        <div className="monograph-bio">
                            <h2>{copy.path}</h2>
                            <p>{artist.bio}</p>
                        </div>
                    )}
                    {achievements.length > 0 && (
                        <div className="monograph-facts">
                            <h2>{copy.distinctions}</h2>
                            <ol>
                                {achievements.map((item, index) => (
                                    <li key={item}>
                                        <span>{String(index + 1).padStart(2, '0')}</span>
                                        {item}
                                    </li>
                                ))}
                            </ol>
                        </div>
                    )}
                    {contacts.length > 0 && (
                        <div className="monograph-contact">
                            <h2>{copy.contact}</h2>
                            <p>
                                {contacts.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </p>
                        </div>
                    )}
                </div>
            </div>

            <section className="monograph-works">
                <header>
                    <p className="eyebrow">{copy.works}</p>
                    <p className="monograph-count">
                        <span className="serif">{String(artistWorks.length).padStart(2, '0')}</span>
                        {artistWorks.length > 1 ? copy.worksCount : copy.worksCountOne}
                    </p>
                </header>
                {artistWorks.length === 0 ? (
                    <p className="monograph-empty">{copy.emptyWorks}</p>
                ) : (
                    <div className="monograph-grid">
                        {artistWorks.map((art, index) => (
                            <Link to={`/artwork/${art.id}`} key={art.id} className="monograph-piece">
                                <figure>
                                    <img src={art.image} alt="" />
                                </figure>
                                <div>
                                    <span>{String(index + 1).padStart(2, '0')}</span>
                                    <h3 className="serif">{art.title}</h3>
                                    {art.technique && <p>{art.technique}</p>}
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </article>
    );
};

export default ArtistProfile;
