import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useContent } from '../../contexts/ContentContext';
import { useLanguage } from '../../context/LanguageContext';
import ThemeToggle from '../ui/ThemeToggle';
import logo from '../../assets/images/logo.jpeg';
import './Navbar.css';

const Navbar = () => {
    const { cartCount, setIsCartOpen } = useCart();
    const { currentUser, logout } = useAuth();
    const { settings, session, logout: endStaff } = useContent();
    const { lang, setLang, t } = useLanguage();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const isAdmin = currentUser?.role === 'admin' || session?.role === 'admin' || session?.role === 'editeur';
    const isCourier = currentUser?.role === 'livreur';
    const isClient = session?.role === 'client' || (currentUser && !isAdmin && !isCourier);
    const leave = () => {
        logout();
        endStaff();
        setIsMenuOpen(false);
    };

    return (
        <nav className="navbar glass">
            <div className="nav-container">
                <div className="nav-logo">
                    <img src={settings.logo || logo} alt="Elikia Arts" className="logo-img" />
                    <span className="serif">{settings.siteName || 'ELIKIA ARTS'}</span>
                </div>

                <div className={`nav-links ${isMenuOpen ? 'mobile-open' : ''}`}>
                    {isAdmin ? (
                        <>
                            <Link to="/admin" onClick={() => setIsMenuOpen(false)}>Backoffice</Link>
                            <NavLink to="/" end onClick={() => setIsMenuOpen(false)}>{t.nav.home}</NavLink>
                            <NavLink to="/gallery" onClick={() => setIsMenuOpen(false)}>{t.nav.gallery}</NavLink>
                        </>
                    ) : isCourier ? (
                        <>
                            <Link to="/delivery" onClick={() => setIsMenuOpen(false)}>Dashboard Livreur</Link>
                            <Link to="/journal" onClick={() => setIsMenuOpen(false)}>Histoires</Link>
                        </>
                    ) : (
                        <>
                            <NavLink to="/" end onClick={() => setIsMenuOpen(false)}>{t.nav.home}</NavLink>
                            <NavLink to="/gallery" onClick={() => setIsMenuOpen(false)}>{t.nav.gallery}</NavLink>
                            <NavLink to="/artists" onClick={() => setIsMenuOpen(false)}>{t.nav.artists}</NavLink>
                            <NavLink to="/journal" onClick={() => setIsMenuOpen(false)}>{t.nav.news}</NavLink>
                            <NavLink to="/contact" onClick={() => setIsMenuOpen(false)}>{t.nav.contact}</NavLink>
                        </>
                    )}
                </div>

                <div className="nav-actions">
                    <div className="lang-switch" role="group" aria-label="Langue">
                        <button type="button" className={lang === 'fr' ? 'active' : ''} onClick={() => setLang('fr')}>FR</button>
                        <button type="button" className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
                    </div>
                    <ThemeToggle />

                    {isAdmin ? (
                        <button onClick={leave} className="btn-logout-nav">
                            Déconnexion
                        </button>
                    ) : isClient ? (
                        <Link to="/profile" className="user-icon" aria-label="Mon Profil">
                            <User size={22} />
                        </Link>
                    ) : (
                        <Link to="/login" className="btn-login-nav">
                            Connexion
                        </Link>
                    )}

                    {!isAdmin && !isCourier && (
                        <button className="cart-icon" onClick={() => setIsCartOpen(true)}>
                            <ShoppingBag size={22} />
                            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                        </button>
                    )}
                    <button
                        className="mobile-toggle"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
