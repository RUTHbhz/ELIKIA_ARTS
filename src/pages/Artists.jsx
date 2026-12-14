import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Instagram, Globe } from 'lucide-react';
import { useContent } from '../contexts/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import './Artists.css';

const Artists = () => {
    const { t } = useLanguage();
    const copy = t.artists;
    const { publishedArtists } = useContent();
    const artists = publishedArtists;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    return (
        <main className="artists-page container">
            <header className="artists-header">
                <p className="eyebrow">{copy.kicker}</p>
                <motion.h1
                    className="serif"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {copy.title}
                </motion.h1>
                <p>{copy.text}</p>
            </header>

            <motion.div
                className="artists-grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {artists.map((artist) => (
                        <motion.article
                            key={artist.id}
                            className="artist-card-pro glass"
                            variants={cardVariants}
                            whileHover={{ y: -10 }}
                        >
                            <div className="card-visual">
                                <div className="portrait-frame">
                                    <img src={artist.portrait} alt={artist.name} />
                                </div>
                                <div className="card-overlay"></div>
                            </div>

                            <div className="card-content">
                                <div className="artist-identity">
                                    <h2 className="serif">{artist.name}</h2>
                                    <span className="artist-role">{artist.role}</span>
                                </div>

                                <p className="artist-bio-short">
                                    {artist.bio ? artist.bio.substring(0, 140) : ''}{artist.bio && artist.bio.length > 140 ? '…' : ''}
                                </p>

                                <div className="artist-meta">
                                    <div className="meta-item">
                                        <span className="label">Spécialité</span>
                                        <span className="value">{artist.specialty}</span>
                                    </div>
                                </div>

                                <div className="card-actions">
                                    <Link to={`/artist/${artist.id}`} className="btn-discover">
                                        <span>{copy.view}</span>
                                        <ArrowRight size={16} />
                                    </Link>
                                    <div className="social-links">
                                        {artist.instagram && (
                                            <a className="social-btn" href={artist.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
                                        )}
                                        {artist.website && (
                                            <a className="social-btn" href={artist.website} target="_blank" rel="noreferrer" aria-label="Site"><Globe size={18} /></a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.article>
                ))}
            </motion.div>
        </main>
    );
};

export default Artists;
