import { useState } from 'react';
import { useContent } from '../contexts/ContentContext';
import { readImageFile } from '../services/contentStore';
import { Empty, Field, ImageField } from './fields';

const TEXT_FIELDS = [
    ['heroKicker', 'Accroche'],
    ['heroTitle', 'Titre principal'],
    ['heroAccent', 'Phrase d’identité'],
    ['heroSubtitle', 'Texte de la bannière', true],
    ['manifestoTitle', 'Titre de présentation'],
    ['manifestoLead', 'Introduction', true],
    ['manifestoBody', 'Texte de présentation', true]
];

const PAGE_FIELDS = [
    ['aboutHistory', 'Histoire', true],
    ['aboutVision', 'Vision', true],
    ['aboutMission', 'Mission', true],
    ['aboutValues', 'Valeurs, une par ligne', true],
    ['aboutObjectives', 'Objectifs, un par ligne', true],
    ['aboutEngagement', 'Engagement', true]
];

function TextEditor({ title, intro, fields, imageFields = [] }) {
    const { settings, updateSettings } = useContent();
    const [form, setForm] = useState(settings);
    const [saved, setSaved] = useState(false);

    const save = (event) => {
        event.preventDefault();
        updateSettings(form);
        setSaved(true);
    };

    return (
        <section className="admin-panel">
            <header className="admin-panel-head">
                <div>
                    <h2>{title}</h2>
                    <p>{intro}</p>
                </div>
            </header>
            <form className="admin-form" onSubmit={save}>
                {imageFields.map(([name, label]) => (
                    <ImageField
                        key={name}
                        label={label}
                        value={form[name] || ''}
                        onChange={(url) => setForm((current) => ({ ...current, [name]: url }))}
                    />
                ))}
                {fields.map(([name, label, long]) => (
                    <Field key={name} label={label}>
                        {long ? (
                            <textarea rows="4" value={form[name] || ''} onChange={(event) => setForm({ ...form, [name]: event.target.value })} />
                        ) : (
                            <input value={form[name] || ''} onChange={(event) => setForm({ ...form, [name]: event.target.value })} />
                        )}
                    </Field>
                ))}
                <div className="form-actions">
                    <button type="submit" className="btn-solid">Enregistrer</button>
                    {saved ? <span>Enregistré. Le site public est à jour.</span> : null}
                </div>
            </form>
        </section>
    );
}

export function HomeModule() {
    return (
        <TextEditor
            title="Accueil"
            intro="Bannière, textes et images des premières sections. Les œuvres et artistes mis en avant se choisissent dans leurs fiches."
            fields={TEXT_FIELDS}
            imageFields={[
                ['heroImage', 'Image de la bannière'],
                ['manifestoImage', 'Image de présentation']
            ]}
        />
    );
}

export function PagesModule() {
    return (
        <TextEditor
            title="Pages du site"
            intro="Textes de la page À propos. Chaque ligne des valeurs et des objectifs devient un point."
            fields={PAGE_FIELDS}
        />
    );
}

export function SettingsModule() {
    const { settings, updateSettings, resetContent } = useContent();
    const [form, setForm] = useState(settings);
    const [saved, setSaved] = useState(false);

    const set = (name, value) => setForm((current) => ({ ...current, [name]: value }));

    return (
        <section className="admin-panel">
            <header className="admin-panel-head">
                <div>
                    <h2>Paramètres</h2>
                    <p>Nom, logo, couleurs, coordonnées et réseaux sociaux.</p>
                </div>
            </header>
            <form className="admin-form" onSubmit={(event) => { event.preventDefault(); updateSettings(form); setSaved(true); }}>
                <ImageField label="Logo" value={form.logo} onChange={(logo) => set('logo', logo)} />
                <Field label="Nom affiché"><input value={form.siteName || ''} onChange={(event) => set('siteName', event.target.value)} /></Field>
                <div className="form-grid">
                    <Field label="Couleur d’accent"><input type="color" value={form.colorPrimary || '#1A6A90'} onChange={(event) => set('colorPrimary', event.target.value)} /></Field>
                    <Field label="Fond"><input type="color" value={form.colorBackground || '#F6F3EE'} onChange={(event) => set('colorBackground', event.target.value)} /></Field>
                    <Field label="Texte"><input type="color" value={form.colorText || '#14181C'} onChange={(event) => set('colorText', event.target.value)} /></Field>
                    <Field label="Section contrastée"><input type="color" value={form.colorAccent || '#102833'} onChange={(event) => set('colorAccent', event.target.value)} /></Field>
                </div>
                <div className="form-grid">
                    <Field label="Adresse"><input value={form.addressLine1 || ''} onChange={(event) => set('addressLine1', event.target.value)} /></Field>
                    <Field label="Localité"><input value={form.addressLine2 || ''} onChange={(event) => set('addressLine2', event.target.value)} /></Field>
                    <Field label="E-mail"><input value={form.email || ''} onChange={(event) => set('email', event.target.value)} /></Field>
                    <Field label="Téléphone"><input value={form.phone || ''} onChange={(event) => set('phone', event.target.value)} /></Field>
                    <Field label="Instagram"><input value={form.instagram || ''} onChange={(event) => set('instagram', event.target.value)} /></Field>
                    <Field label="Facebook"><input value={form.facebook || ''} onChange={(event) => set('facebook', event.target.value)} /></Field>
                </div>
                <div className="form-actions">
                    <button type="submit" className="btn-solid">Enregistrer</button>
                    {saved ? <span>Paramètres appliqués au site.</span> : null}
                </div>
            </form>
            <button type="button" className="btn-quiet danger-text" onClick={() => {
                if (window.confirm('Revenir aux contenus d’origine ? Les modifications locales seront effacées.')) resetContent();
            }}>
                Rétablir les contenus d’origine
            </button>
        </section>
    );
}

export function MediaModule() {
    const { media, addMedia, deleteMedia } = useContent();
    const [busy, setBusy] = useState(false);

    const upload = async (event) => {
        const files = [...(event.target.files || [])];
        setBusy(true);
        for (const file of files) {
            try {
                const url = await readImageFile(file);
                addMedia({ name: file.name, url, kind: 'fichier' });
            } catch {
                // Une image illisible est ignorée, les autres continuent.
            }
        }
        setBusy(false);
    };

    return (
        <section className="admin-panel">
            <header className="admin-panel-head">
                <div>
                    <h2>Médias</h2>
                    <p>Photographies, portraits et visuels utilisés sur le site.</p>
                </div>
                <label className="btn-solid file-btn">
                    Importer
                    <input type="file" accept="image/*" multiple onChange={upload} />
                </label>
            </header>
            {busy ? <p>Import en cours…</p> : null}
            {media.length === 0 ? <Empty>Aucun média.</Empty> : (
                <ul className="media-grid">
                    {media.map((item) => (
                        <li key={item.id}>
                            <img src={item.url} alt={item.name} />
                            <span>{item.name}</span>
                            <button type="button" onClick={() => deleteMedia(item.id)}>Retirer</button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

const TYPE_LABELS = {
    message: 'Message',
    acquisition: 'Acquisition',
    commission: 'Commande',
    exhibition: 'Exposition',
    collaboration: 'Collaboration'
};

export function MessagesModule() {
    const { messages, updateMessage, deleteMessage } = useContent();

    return (
        <section className="admin-panel">
            <header className="admin-panel-head">
                <div>
                    <h2>Messages</h2>
                    <p>Demandes envoyées depuis le formulaire du site.</p>
                </div>
            </header>
            {messages.length === 0 ? <Empty>Aucun message pour le moment.</Empty> : (
                <ul className="message-list">
                    {messages.map((item) => (
                        <li key={item.id}>
                            <header>
                                <strong>{item.name}</strong>
                                <span>{TYPE_LABELS[item.type] || item.type}</span>
                                <time>{new Date(item.createdAt).toLocaleString('fr-FR')}</time>
                            </header>
                            <p>{item.email}{item.phone ? ` · ${item.phone}` : ''}</p>
                            {item.artwork ? <p>Œuvre : {item.artwork}</p> : null}
                            <p>{item.message}</p>
                            <div className="card-actions">
                                <button type="button" onClick={() => updateMessage(item.id, { status: 'lue' })}>Marquer lu</button>
                                <button type="button" onClick={() => updateMessage(item.id, { status: 'traitee' })}>Traité</button>
                                <button type="button" className="danger" onClick={() => deleteMessage(item.id)}>Supprimer</button>
                                <em>{item.status}</em>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

const blankUser = { name: '', email: '', role: 'editeur', password: '' };

export function UsersModule() {
    const { users, saveUser, deleteUser } = useContent();
    const [form, setForm] = useState(blankUser);
    const [editing, setEditing] = useState(null);

    const open = (user) => {
        setEditing(user?.id || 'new');
        setForm(user ? { ...blankUser, ...user, password: '' } : blankUser);
    };

    const save = (event) => {
        event.preventDefault();
        saveUser({ ...form, id: editing === 'new' ? undefined : form.id, password: form.password });
        setEditing(null);
    };

    return (
        <section className="admin-panel">
            <header className="admin-panel-head">
                <div>
                    <h2>Utilisateurs</h2>
                    <p>Administrateurs et éditeurs du collectif. Les droits définitifs seront portés par le serveur.</p>
                </div>
                <button type="button" className="btn-solid" onClick={() => open(null)}>Inviter</button>
            </header>
            {editing ? (
                <form className="admin-form" onSubmit={save}>
                    <div className="form-grid">
                        <Field label="Nom"><input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></Field>
                        <Field label="E-mail"><input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></Field>
                        <Field label="Rôle">
                            <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
                                <option value="admin">Administrateur</option>
                                <option value="editeur">Éditeur</option>
                            </select>
                        </Field>
                        <Field label="Mot de passe">
                            <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder={editing === 'new' ? '' : 'Laisser vide pour conserver'} />
                        </Field>
                    </div>
                    <div className="form-actions">
                        <button type="button" className="btn-quiet" onClick={() => setEditing(null)}>Annuler</button>
                        <button type="submit" className="btn-solid">Enregistrer</button>
                    </div>
                </form>
            ) : null}
            <ul className="admin-cards plain">
                {users.map((user) => (
                    <li key={user.id}>
                        <div>
                            <strong>{user.name}</strong>
                            <span>{user.email}</span>
                        </div>
                        <div className="card-meta"><em>{user.role === 'admin' ? 'Administrateur' : 'Éditeur'}</em></div>
                        <div className="card-actions">
                            <button type="button" onClick={() => open(user)}>Modifier</button>
                            <button type="button" className="danger" onClick={() => deleteUser(user.id)}>Retirer</button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export function DashboardModule() {
    const { artworks, artists, activities, messages } = useContent();
    const published = artworks.filter((item) => item.published).length;
    const drafts = artworks.length - published;
    const unread = messages.filter((item) => item.status === 'nouvelle').length;
    const recent = [...messages].slice(0, 4);

    return (
        <section className="admin-panel">
            <header className="admin-panel-head">
                <div>
                    <h2>Tableau de bord</h2>
                    <p>Un résumé du catalogue, des activités et des demandes.</p>
                </div>
            </header>
            <div className="stat-grid">
                <article><strong>{published}</strong><span>Œuvres publiées</span></article>
                <article><strong>{drafts}</strong><span>Brouillons</span></article>
                <article><strong>{artists.length}</strong><span>Artistes</span></article>
                <article><strong>{activities.filter((item) => item.published).length}</strong><span>Activités en ligne</span></article>
                <article><strong>{unread}</strong><span>Messages nouveaux</span></article>
            </div>
            <h3>Demandes récentes</h3>
            {recent.length === 0 ? <Empty>Aucune demande récente.</Empty> : (
                <ul className="message-list">
                    {recent.map((item) => (
                        <li key={item.id}>
                            <header>
                                <strong>{item.name}</strong>
                                <span>{TYPE_LABELS[item.type] || item.type}</span>
                            </header>
                            <p>{item.message}</p>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
