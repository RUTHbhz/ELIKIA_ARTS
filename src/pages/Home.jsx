import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ContactSection from '../components/sections/ContactSection';
import AboutStory from '../components/sections/AboutStory';
import { useLanguage } from '../context/LanguageContext';
import { useContent } from '../contexts/ContentContext';
import './Home.css';
import './Gallery.css';

const Home = () => {
    const { t } = useLanguage();
    const { settings: site, featuredArtworks, featuredArtists, publishedArtworks, publishedArtists, publishedActivities } = useContent();
    const copy = t.home;
    const heroArt = site.heroImage ? { image: site.heroImage, title: site.heroTitle } : featuredArtworks[0];
    const recentStories = publishedActivities.slice(0, 2);
    const framePortrait = (img) => {
        if (!img?.naturalWidth) return;
        img.style.objectPosition = img.naturalWidth > img.naturalHeight ? '76% 40%' : 'center 18%';
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.3 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 1.2, cubicBezier: [0.2, 1, 0.3, 1] }
        }
    };

    return (
        <main className="home-page" id="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-image-wrap">
                    {heroArt && (
                            <img
                                src={heroArt.image}
                                alt={heroArt.title}
                                className="hero-image"
                            />
                    )}
                    <div className="hero-overlay"></div>

                    {/* Decorative Artistic Elements */}
                    <div className="hero-decor-grid"></div>
                    <div className="hero-marker tm"></div>
                    <div className="hero-marker tr"></div>
                    <div className="hero-marker bl"></div>
                </div>

                <div className="hero-coordinates">
                    <span className="coord-point">2.5027° S</span>
                    <span className="coord-divider">/</span>
                    <span className="coord-point">29.1849° E</span>
                </div>

                <div className="container hero-editorial-grid">
                    <motion.div
                        className="hero-main-content"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.p variants={itemVariants} className="eyebrow">{site?.heroKicker || copy.heroKicker}</motion.p>

                        <motion.h1 variants={itemVariants} className="hero-title serif">
                            {site?.heroTitle || copy.heroTitle}
                            <span className="split-reveal">{site?.heroAccent || copy.heroAccent}</span>
                        </motion.h1>

                        <motion.p variants={itemVariants} className="hero-subtitle">
                            {site?.heroSubtitle || copy.heroSubtitle}
                        </motion.p>

                        <motion.div variants={itemVariants} className="hero-cta">
                            <Link to="/gallery" className="btn-luxury-primary">
                                <span>{copy.explore}</span>
                            </Link>
                            <Link to="/artists" className="btn-luxury-secondary">
                                <span>{copy.meet}</span>
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>

                <motion.div
                    className="scroll-indicator-minimal"
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    transition={{ delay: 2, duration: 1.5 }}
                >
                    <div className="scroll-line"></div>
                </motion.div>
            </section>

            {/* History & Manifesto Section */}
            <section className="manifesto container">
                <div className="manifesto-grid">
                    <div className="manifesto-text">
                        <h2 className="serif">{site?.manifestoTitle || copy.manifestoTitle}</h2>
                        <p className="highlight">
                            {site?.manifestoLead || copy.manifestoLead}
                        </p>
                        <p>
                            {site?.manifestoBody || copy.manifestoBody}
                        </p>

                        <div className="manifesto-stats">
                            <div className="stat-item">
                                <span className="serif">{publishedArtworks.length}</span>
                                <p>{copy.worksStat}</p>
                            </div>
                            <div className="stat-item">
                                <span className="serif">{publishedArtists.length}</span>
                                <p>{copy.artistsStat}</p>
                            </div>
                        </div>
                    </div>

                    <div className="manifesto-image-container">
                        <img src={site.manifestoImage || '/assets/images/art3.jpeg'} alt="Atelier Elikia" />
                    </div>
                </div>
            </section>

            <AboutStory />

            {/* Gallery Preview Section */}
            <section className="home-gallery-preview container">
                <header className="section-header">
                    <p className="eyebrow">{copy.selectionKicker}</p>
                    <h2 className="serif">{copy.selectionTitle}</h2>
                    <p>{copy.selectionText}</p>
                </header>
                <div className="artwork-grid">
                    {featuredArtworks.map(art => (
                            <div key={art.id} className="artwork-card glass animate-fade">
                                <div className="artwork-image-wrapper">
                                    <img src={art.image} alt={art.title} />
                                    <div className="artwork-overlay">
                                        <Link to={`/artwork/${art.id}`} className="btn-view">{copy.contemplate}</Link>
                                    </div>
                                </div>
                                <div className="artwork-info">
                                    <p className="artist-name">{art.artist}</p>
                                    <h3 className="serif"><Link to={`/artwork/${art.id}`}>{art.title}</Link></h3>
                                </div>
                            </div>
                    ))}
                </div>
                <div className="section-footer">
                    <Link to="/gallery" className="btn btn-secondary">{copy.allWorks}</Link>
                </div>
            </section>

            <section className="home-artists-preview container">
                <header className="roster-head">
                    <div>
                        <p className="eyebrow">{copy.artistsKicker}</p>
                        <h2 className="serif">{copy.artistsTitle}</h2>
                        <p className="roster-lead">{copy.artistsText}</p>
                    </div>
                    <Link to="/artists" className="roster-all">{copy.allArtists}</Link>
                </header>
                <div className="roster-wall">
                    {featuredArtists.map((artist, index) => (
                        <Link to={`/artist/${artist.id}`} key={artist.id} className="roster-piece">
                            <figure className="roster-mat">
                                <img
                                    src={artist.portrait}
                                    alt=""
                                    ref={framePortrait}
                                    onLoad={(event) => framePortrait(event.currentTarget)}
                                />
                            </figure>
                            <div className="roster-caption">
                                <span className="roster-index">{String(index + 1).padStart(2, '0')}</span>
                                <div>
                                    <h3 className="serif">{artist.name}</h3>
                                    <p>{artist.role}</p>
                                    <span>{artist.specialty}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="home-journal-preview container">
                <header className="section-header">
                    <p className="eyebrow">{copy.newsKicker}</p>
                    <h2 className="serif">{copy.newsTitle}</h2>
                    <p>{copy.newsText}</p>
                </header>
                <div className="stories-grid-mini">
                    {recentStories.map(story => (
                            <article key={story.id} className="story-card-mini glass animate-fade">
                                <div className="story-image">
                                    <img src={story.image} alt={story.title} />
                                </div>
                                <div className="story-details">
                                    <span className="story-date">{story.date}</span>
                                    <h3 className="serif">{story.title}</h3>
                                    <p>{story.excerpt}</p>
                                    <Link to={`/journal/${story.id}`} className="btn-text">{copy.read} →</Link>
                                </div>
                            </article>
                    ))}
                </div>
                <div className="section-footer">
                    <Link to="/journal" className="btn btn-secondary">{copy.allNews}</Link>
                </div>
            </section>

            <section className="gallery-invite">
                <div className="gallery-invite-plate">
                    <div>
                        <p className="eyebrow">{copy.inviteKicker}</p>
                        <h2 className="serif">{copy.inviteTitle}</h2>
                    </div>
                    <div className="gallery-invite-aside">
                        <p>{copy.inviteText}</p>
                        <Link to="/gallery" className="gallery-invite-link">{copy.inviteCta}</Link>
                    </div>
                </div>
            </section>

            <ContactSection />
        </main>
    );
};

export default Home;
