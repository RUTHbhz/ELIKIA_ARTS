import { useEffect, useState } from 'react';
import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import {
    LayoutDashboard, Palette, Users, CalendarDays, FileText, Home, Images, Mail, Settings, Shield, Menu, X
} from 'lucide-react';
import { useContent } from '../contexts/ContentContext';
import { ActivitiesModule, ArtistsModule, ArtworksModule } from './CatalogModules';
import {
    DashboardModule, HomeModule, MediaModule, MessagesModule, PagesModule, SettingsModule, UsersModule
} from './SiteModules';
import './admin.css';

const LINKS = [
    { to: '/admin', end: true, label: 'Tableau de bord', icon: LayoutDashboard },
    { to: '/admin/oeuvres', label: 'Œuvres', icon: Palette },
    { to: '/admin/artistes', label: 'Artistes', icon: Users },
    { to: '/admin/activites', label: 'Activités', icon: CalendarDays },
    { to: '/admin/pages', label: 'Pages', icon: FileText },
    { to: '/admin/accueil', label: 'Accueil', icon: Home },
    { to: '/admin/medias', label: 'Médias', icon: Images },
    { to: '/admin/messages', label: 'Messages', icon: Mail },
    { to: '/admin/parametres', label: 'Paramètres', icon: Settings, adminOnly: true },
    { to: '/admin/utilisateurs', label: 'Utilisateurs', icon: Shield, adminOnly: true }
];

function AdminLogin() {
    const { login } = useContent();
    const [email, setEmail] = useState('admin@elikia-arts.com');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const submit = (event) => {
        event.preventDefault();
        const ok = login(email, password);
        setError(ok ? '' : 'Ces identifiants ne correspondent pas.');
    };

    return (
        <main className="admin-login">
            <form onSubmit={submit}>
                <p className="admin-kicker">Elikia Arts</p>
                <h1>Espace du collectif</h1>
                <p>Cette entrée est locale, en attendant le serveur. Elle sert à préparer le catalogue et les textes.</p>
                <label>
                    E-mail
                    <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
                </label>
                <label>
                    Mot de passe
                    <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
                </label>
                {error ? <p className="field-error">{error}</p> : null}
                <button type="submit">Entrer</button>
                <p className="login-hint">Accès de travail : admin@elikia-arts.com · elikia-arts</p>
            </form>
        </main>
    );
}

function AdminShell() {
    const { session, logout, persistError } = useContent();
    const [open, setOpen] = useState(false);
    const links = LINKS.filter((item) => !item.adminOnly || session?.role === 'admin');

    return (
        <div className="admin-shell">
            <button type="button" className="admin-menu" onClick={() => setOpen(true)} aria-label="Ouvrir le menu">
                <Menu size={22} />
            </button>
            <aside className={open ? 'open' : ''}>
                <div className="admin-brand">
                    <span>Elikia</span>
                    <button type="button" className="admin-close" onClick={() => setOpen(false)} aria-label="Fermer le menu"><X size={20} /></button>
                </div>
                <nav>
                    {links.map((item) => (
                        <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setOpen(false)}>
                            <item.icon size={18} />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
                <footer>
                    <p>{session?.name}</p>
                    <button type="button" onClick={logout}>Quitter</button>
                </footer>
            </aside>
            {open ? <button type="button" className="admin-backdrop" aria-label="Fermer" onClick={() => setOpen(false)} /> : null}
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
    const { session } = useContent();

    useEffect(() => {
        document.body.classList.add('is-admin');
        return () => document.body.classList.remove('is-admin');
    }, []);

    if (!session) return <AdminLogin />;
    return <AdminShell />;
}
