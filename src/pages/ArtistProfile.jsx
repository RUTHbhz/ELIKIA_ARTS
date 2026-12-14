import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import './ArtistProfile.css';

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

    return (
        <div className="artist-profile-page">
            <header className="profile-header container">
                <div className="profile-portrait">
                    <img src={artist.portrait} alt={artist.name} />
                </div>
                <div className="header-info">
                    <p className="eyebrow">{artist.role}</p>
                    <h1 className="serif">{artist.name}</h1>
                    {artist.specialty && <p className="profile-specialty">{artist.specialty}</p>}
                    {artist.vision && (
                        <blockquote className="serif">“{artist.vision}”</blockquote>
                    )}
                    {achievements.length > 0 && (
                        <ul className="profile-badges">
                            {achievements.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    )}
                    <Link to="/artists" className="profile-back">{copy.back}</Link>
                </div>
            </header>

            <section className="profile-narrative container">
                <article className="bio-column">
                    <h2 className="serif">{copy.path}</h2>
                    <p>{artist.bio}</p>
                </article>
                <aside className="profile-aside">
                    {achievements.length > 0 && (
                        <div>
                            <h3 className="serif">{copy.distinctions}</h3>
                            <ul>
                                {achievements.map((item) => <li key={item}>{item}</li>)}
                            </ul>
                        </div>
                    )}
                    {artist.specialty && (
                        <div>
                            <h3 className="serif">{copy.specialty}</h3>
                            <p>{artist.specialty}</p>
                        </div>
                    )}
                    {(artist.instagram || artist.email || artist.website) && (
                        <div>
                            <h3 className="serif">{copy.contact}</h3>
                            {artist.email && <p><a href={`mailto:${artist.email}`}>{artist.email}</a></p>}
                            {artist.instagram && <p><a href={artist.instagram} target="_blank" rel="noreferrer">Instagram</a></p>}
                            {artist.website && <p><a href={artist.website} target="_blank" rel="noreferrer">Site</a></p>}
                        </div>
                    )}
                </aside>
            </section>

            <section className="profile-works-section container">
                <header className="section-header">
                    <p className="eyebrow">{copy.works}</p>
                    <h2 className="serif">{artist.name}</h2>
                    <p>{copy.worksLead} {artist.name}.</p>
                </header>
                {artistWorks.length === 0 ? (
                    <p className="profile-empty">{copy.emptyWorks}</p>
                ) : (
                    <div className="profile-works">
                        {artistWorks.map((art) => (
                            <Link to={`/artwork/${art.id}`} key={art.id} className="profile-work">
                                <img src={art.image} alt={art.title} />
                                <div>
                                    <h3 className="serif">{art.title}</h3>
                                    <p>{art.technique}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default ArtistProfile;
