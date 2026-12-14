import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Maximize2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useContent } from '../contexts/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import Lightbox from '../components/ui/Lightbox';
import './ArtworkDetail.css';

const ArtworkDetail = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const { t } = useLanguage();
    const copy = t.artwork;
    const { publishedArtworks } = useContent();
    const art = publishedArtworks.find((item) => String(item.id) === String(id));
    const [open, setOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    if (!art) return <div className="container artwork-detail"><p>{copy.missing}</p></div>;

    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const shareText = `${art.title} — ${art.artist}`;

    const share = async () => {
        if (navigator.share) {
            try {
                await navigator.share({ title: art.title, text: shareText, url: shareUrl });
                return;
            } catch {
                return;
            }
        }
        try {
            await navigator.clipboard.writeText(shareUrl);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    return (
        <div className="artwork-detail container">
            <Link to="/gallery" className="back-link">← {copy.back}</Link>

            <div className="detail-grid">
                <div className="detail-image-section">
                    <button type="button" className="image-container" onClick={() => setOpen(true)}>
                        <img src={art.image} alt={art.title} />
                    </button>
                    <button type="button" className="image-zoom-hint" onClick={() => setOpen(true)}>
                        <Maximize2 size={14} /> {copy.expand}
                    </button>
                </div>

                <div className="detail-info-section">
                    <header className="info-header">
                        <p className="artist-tag">{art.artist}</p>
                        <h1 className="serif">{art.title}</h1>
                        {art.price ? <div className="price-tag serif">{art.price} $</div> : null}
                        {art.status === 'sold' ? <p className="artist-tag">Vendue</p> : null}
                        {art.status === 'exhibited' ? <p className="artist-tag">Exposée</p> : null}
                    </header>

                    <div className="info-body">
                        {art.description && (
                            <div className="story-section">
                                <h3 className="serif">{copy.story}</h3>
                                <p>{art.description}</p>
                            </div>
                        )}

                        <div className="specs-section">
                            <div className="spec-item">
                                <span>{copy.technique}</span>
                                <p>{art.technique || '—'}</p>
                            </div>
                            <div className="spec-item">
                                <span>{copy.dimensions}</span>
                                <p>{art.dimensions || '—'}</p>
                            </div>
                            <div className="spec-item">
                                <span>{copy.year}</span>
                                <p>{art.year || '—'}</p>
                            </div>
                        </div>

                        <div className="order-actions">
                            <button
                                className="btn btn-primary btn-block"
                                onClick={() => addToCart(art)}
                            >
                                {copy.cart}
                            </button>
                            <Link
                                className="btn btn-secondary btn-block"
                                to={`/contact?sujet=acquisition&oeuvre=${encodeURIComponent(art.title)}`}
                            >
                                {copy.inquire}
                            </Link>
                        </div>

                        <div className="share-row">
                            <button type="button" className="btn btn-secondary" onClick={share}>
                                {copied ? copy.copied : copy.share}
                            </button>
                            <a
                                className="share-link"
                                href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                WhatsApp
                            </a>
                            <a
                                className="share-link"
                                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Facebook
                            </a>
                        </div>

                        <div className="trust-badges">
                            <p>{copy.authenticity}</p>
                        </div>
                    </div>
                </div>
            </div>

            {open && <Lightbox src={art.image} alt={art.title} onClose={() => setOpen(false)} />}
        </div>
    );
};

export default ArtworkDetail;
