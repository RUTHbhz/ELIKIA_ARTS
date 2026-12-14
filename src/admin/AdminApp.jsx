import { useEffect, useLayoutEffect, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, Palette, FileText, Mail, Settings, Sun, Moon, ChevronDown, LogOut, ArrowUpRight
} from 'lucide-react';
import { useContent } from '../contexts/ContentContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { ActivitiesModule, ArtistsModule, ArtworksModule } from './CatalogModules';
import {
    DashboardModule, HomeModule, MediaModule, MessagesModule, PagesModule, SettingsModule, UsersModule
} from './SiteModules';
import './admin.css';

const NAV = [
    { to: '/admin', end: true, label: 'Tableau de bord', icon: LayoutDashboard },
    {
        id: 'catalogue',
        label: 'Catalogue',
        icon: Palette,
        items: [
            { to: '/admin/oeuvres', label: 'Œuvres' },
            { to: '/admin/artistes', label: 'Artistes' },
            { to: '/admin/activites', label: 'Activités' }
        ]
    },
    {
        id: 'edition',
        label: 'Édition',
        icon: FileText,
        items: [
            { to: '/admin/accueil', label: 'Accueil' },
            { to: '/admin/pages', label: 'Pages' },
            { to: '/admin/medias', label: 'Médias' }
        ]
    },
    { to: '/admin/messages', label: 'Messages', icon: Mail },
    {
        id: 'reglages',
        label: 'Réglages',
        icon: Settings,
        adminOnly: true,
        items: [
            { to: '/admin/parametres', label: 'Paramètres' },
            { to: '/admin/utilisateurs', label: 'Utilisateurs' }
        ]
    }
];

function ThemeButton() {
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <button type="button" className="admin-theme" onClick={toggleTheme} aria-label="Changer de thème">
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
    );
}

function AdminShell() {
    const { session, logout, persistError } = useContent();
    const { logout: signOutSite } = useAuth();
    const { pathname } = useLocation();
    const [openMenu, setOpenMenu] = useState(null);
    const isWide = () => window.matchMedia('(min-width: 860px)').matches;
    const entries = NAV.filter((item) => !item.adminOnly || session?.role === 'admin');

    useEffect(() => {
        if (!isWide()) {
            setOpenMenu(null);
            return;
        }
        const current = entries.find((item) => item.items?.some((link) => pathname === link.to));
        setOpenMenu(current?.id || null);
    }, [pathname]);

    useEffect(() => {
        if (!openMenu || isWide()) return undefined;
        const close = (event) => {
            if (!event.target.closest('.admin-group')) setOpenMenu(null);
        };
        document.addEventListener('pointerdown', close);
        return () => document.removeEventListener('pointerdown', close);
    }, [openMenu]);

    const here = (to) => pathname === to;

    return (
        <div className="admin-shell">
            <aside>
                <Link to="/admin" className="admin-brand">
                    <span className="admin-mark">E</span>
                    <span className="admin-word">
                        <p className="admin-kicker">Collectif</p>
                        Elikia
                    </span>
                </Link>
                <nav>
                    {entries.map((item) => {
                        if (!item.items) {
                            return (
                                <NavLink key={item.to} to={item.to} end={item.end} className="admin-direct">
                                    <item.icon size={18} />
                                    <span>{item.label}</span>
                                </NavLink>
                            );
                        }
                        const current = item.items.some((link) => here(link.to));
                        const open = openMenu === item.id;
                        return (
                            <div key={item.id} className={open ? 'admin-group is-open' : 'admin-group'}>
                                <button
                                    type="button"
                                    className={current ? 'is-current' : ''}
                                    aria-expanded={open}
                                    onClick={() => setOpenMenu(open ? null : item.id)}
                                >
                                    <item.icon size={18} />
                                    <span>{item.label}</span>
                                    <ChevronDown size={15} className="admin-chevron" />
                                </button>
                                <div className="admin-sub">
                                    {item.items.map((link) => (
                                        <NavLink
                                            key={link.to}
                                            to={link.to}
                                            onClick={() => { if (!isWide()) setOpenMenu(null); }}
                                        >
                                            {link.label}
                                        </NavLink>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </nav>
                <footer>
                    <p>{session?.name}</p>
                    <span>{session?.role === 'admin' ? 'Administrateur' : 'Éditeur'}</span>
                    <div className="admin-foot-actions">
                        <ThemeButton />
                        <Link to="/" className="admin-site-link" aria-label="Voir le site">
                            <ArrowUpRight size={18} />
                            <span>Voir le site</span>
                        </Link>
                        <button type="button" onClick={() => { logout(); signOutSite(); }} aria-label="Quitter">
                            <LogOut size={16} />
                            <span>Quitter</span>
                        </button>
                    </div>
                </footer>
            </aside>
            <div className="admin-content">
                {persistError ? <p className="persist-error">{persistError}</p> : null}
                <Routes>
                    <Route index element={<DashboardModule />} />
                    <Route path="oeuvres" element={<ArtworksModule />} />
                    <Route path="artistes" element={<ArtistsModule />} />
                    <Route path="activites" element={<ActivitiesModule />} />
                    <Route path="pages" element={<PagesModule />} />
                    <Route path="accueil" element={<HomeModule />} />
                    <Route path="medias" element={<MediaModule />} />
                    <Route path="messages" element={<MessagesModule />} />
                    <Route path="parametres" element={session?.role === 'admin' ? <SettingsModule /> : <Navigate to="/admin" replace />} />
                    <Route path="utilisateurs" element={session?.role === 'admin' ? <UsersModule /> : <Navigate to="/admin" replace />} />
                </Routes>
            </div>
        </div>
    );
}

export default function AdminApp() {
    const { session, openSession, users } = useContent();
    const { currentUser } = useAuth();

    useLayoutEffect(() => {
        document.body.classList.add('is-admin');
        return () => document.body.classList.remove('is-admin');
    }, []);

    useEffect(() => {
        if (session || currentUser?.role !== 'admin') return;
        const known = users.find((item) => item.email === currentUser.email);
        openSession(known
            ? { id: known.id, name: known.name, email: known.email, role: 'admin' }
            : {
                id: currentUser.uid,
                name: currentUser.displayName || currentUser.name || 'Administration',
                email: currentUser.email,
                role: 'admin'
            });
    }, [session, currentUser]);

    if (!session) {
        if (currentUser?.role === 'admin') return null;
        return <Navigate to="/login" state={{ from: { pathname: '/admin' } }} replace />;
    }
    return <AdminShell />;
}
