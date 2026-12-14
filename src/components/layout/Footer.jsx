import { Link } from 'react-router-dom';
import { Instagram, Facebook } from 'lucide-react';
import logo from '../../assets/images/logo.jpeg';
import { useLanguage } from '../../context/LanguageContext';
import { useContent } from '../../contexts/ContentContext';
import './Footer.css';

const Footer = () => {
    const { t } = useLanguage();
    const { settings: site } = useContent();
    const copy = t.footer;

    return (
        <footer className="footer-enhanced">
            <div className="footer-container container">
                <div className="footer-brand">
                    <div className="footer-logo">
                        <img src={site?.logo || logo} alt="Elikia Arts" className="footer-logo-img" />
                        <h2 className="serif">ELIKIA ARTS</h2>
                    </div>
                    <p className="footer-motto">{site?.heroAccent || copy.motto}</p>
                    <div className="social-links">
                        <a href={site?.instagram || 'https://instagram.com'} aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={18} /></a>
                        <a href={site?.facebook || 'https://facebook.com'} aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook size={18} /></a>
                    </div>
                </div>

                <div className="footer-links-grid">
                    <div className="links-column">
                        <h4 className="serif">{copy.explore}</h4>
                        <Link to="/gallery">{t.nav.gallery}</Link>
                        <Link to="/artists">{t.nav.artists}</Link>
                        <Link to="/journal">{t.nav.news}</Link>
                    </div>
                    <div className="links-column">
                        <h4 className="serif">{copy.visit}</h4>
                        <Link to="/a-propos">{t.nav.about}</Link>
                        <Link to="/contact?sujet=exhibition">{t.contact.types.exhibition}</Link>
                        <Link to="/contact?sujet=acquisition">{t.contact.types.acquisition}</Link>
                    </div>
                    <div className="links-column">
                        <h4 className="serif">{copy.contact}</h4>
                        <Link to="/contact">{t.nav.contact}</Link>
                        <p>{site?.addressLine1 || 'Goma, Nord-Kivu'}</p>
                        <p>{site?.email || 'contact@elikia-art.com'}</p>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} {copy.rights}</p>
            </div>
        </footer>
    );
};

export default Footer;
