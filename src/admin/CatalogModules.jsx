import { useState } from 'react';
import { useContent } from '../contexts/ContentContext';
import { ACTIVITY_CATEGORIES, ARTWORK_STATUSES, CATEGORIES } from '../services/contentStore';
import { Empty, Field, ImageField } from './fields';

const blankArtwork = {
    title: '', description: '', artistId: '', image: '', dimensions: '', technique: '',
    category: 'Identité', year: '', price: '', status: 'available', published: false, featured: false
};

export function ArtworksModule() {
    const { artworks, artists, saveArtwork, deleteArtwork } = useContent();
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(blankArtwork);

    const open = (artwork) => {
        setEditing(artwork?.id || 'new');
        setForm(artwork ? { ...blankArtwork, ...artwork } : blankArtwork);
    };

    const set = (name, value) => setForm((current) => ({ ...current, [name]: value }));

    const save = (published) => {
        if (!form.title || !form.artistId) return;
        saveArtwork({ ...form, id: editing === 'new' ? undefined : form.id, published });
        setEditing(null);
    };

    if (editing) {
        return (
            <section className="admin-panel">
                <header className="admin-panel-head">
                    <h2>{editing === 'new' ? 'Nouvelle œuvre' : 'Modifier l’œuvre'}</h2>
                    <button type="button" className="btn-quiet" onClick={() => setEditing(null)}>Fermer</button>
                </header>
                <form className="admin-form" onSubmit={(event) => event.preventDefault()}>
                    <ImageField label="Photographie" value={form.image} onChange={(image) => set('image', image)} />
                    <Field label="Titre">
                        <input value={form.title} onChange={(event) => set('title', event.target.value)} required />
                    </Field>
                    <Field label="Description">
                        <textarea rows="4" value={form.description} onChange={(event) => set('description', event.target.value)} />
                    </Field>
                    <Field label="Artiste">
                        <select value={form.artistId} onChange={(event) => set('artistId', event.target.value)} required>
                            <option value="">Choisir un artiste</option>
                            {artists.map((artist) => <option key={artist.id} value={artist.id}>{artist.name}</option>)}
                        </select>
                    </Field>
                    <div className="form-grid">
                        <Field label="Dimensions">
                            <input value={form.dimensions} onChange={(event) => set('dimensions', event.target.value)} placeholder="100 × 120 cm" />
                        </Field>
                        <Field label="Technique">
                            <input value={form.technique} onChange={(event) => set('technique', event.target.value)} placeholder="Huile sur toile" />
                        </Field>
                        <Field label="Catégorie">
                            <select value={form.category} onChange={(event) => set('category', event.target.value)}>
                                {CATEGORIES.map((item) => <option key={item}>{item}</option>)}
                            </select>
                        </Field>
                        <Field label="Année">
                            <input value={form.year} onChange={(event) => set('year', event.target.value)} />
                        </Field>
                        <Field label="Prix ($)">
                            <input value={form.price} onChange={(event) => set('price', event.target.value)} />
                        </Field>
                        <Field label="Disponibilité">
                            <select value={form.status} onChange={(event) => set('status', event.target.value)}>
                                {ARTWORK_STATUSES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                            </select>
                        </Field>
                    </div>
                    <label className="check">
                        <input type="checkbox" checked={Boolean(form.featured)} onChange={(event) => set('featured', event.target.checked)} />
                        Mettre en avant sur l’accueil
                    </label>
                    <div className="form-actions">
                        <button type="button" className="btn-quiet" onClick={() => save(false)}>Enregistrer comme brouillon</button>
                        <button type="button" className="btn-solid" onClick={() => save(true)}>Publier</button>
                    </div>
                </form>
            </section>
        );
    }

    return (
        <section className="admin-panel">
            <header className="admin-panel-head">
                <div>
                    <h2>Œuvres</h2>
                    <p>Ajoutez un tableau, associez-le à son artiste, puis publiez-le dans la galerie.</p>
                </div>
                <button type="button" className="btn-solid" onClick={() => open(null)}>Nouvelle œuvre</button>
            </header>
            {artworks.length === 0 ? <Empty>Aucune œuvre pour le moment.</Empty> : (
                <ul className="admin-cards">
                    {artworks.map((art) => (
                        <li key={art.id}>
                            {art.image ? <img src={art.image} alt="" /> : <span className="thumb-empty" />}
                            <div>
                                <strong>{art.title}</strong>
                                <span>{art.artist}</span>
                                <span>{art.technique} {art.dimensions ? `· ${art.dimensions}` : ''}</span>
                            </div>
                            <div className="card-meta">
                                <em>{art.published ? 'Publié' : 'Brouillon'}</em>
                                <em>{ARTWORK_STATUSES.find((item) => item.value === art.status)?.label}</em>
                                {art.featured ? <em>Accueil</em> : null}
                            </div>
                            <div className="card-actions">
                                <button type="button" onClick={() => open(art)}>Modifier</button>
                                <button type="button" className="danger" onClick={() => deleteArtwork(art.id)}>Supprimer</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

const blankArtist = {
    name: '', role: '', specialty: '', bio: '', portrait: '', email: '', instagram: '', website: '', featured: false
};

export function ArtistsModule() {
    const { artists, saveArtist, deleteArtist } = useContent();
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(blankArtist);
    const set = (name, value) => setForm((current) => ({ ...current, [name]: value }));

    const open = (artist) => {
        setEditing(artist?.id || 'new');
        setForm(artist ? { ...blankArtist, ...artist } : blankArtist);
    };

    const save = () => {
        if (!form.name) return;
        saveArtist({ ...form, id: editing === 'new' ? undefined : form.id });
        setEditing(null);
    };

    if (editing) {
        return (
            <section className="admin-panel">
                <header className="admin-panel-head">
                    <h2>{editing === 'new' ? 'Nouvel artiste' : 'Modifier l’artiste'}</h2>
                    <button type="button" className="btn-quiet" onClick={() => setEditing(null)}>Fermer</button>
                </header>
                <form className="admin-form" onSubmit={(event) => { event.preventDefault(); save(); }}>
                    <ImageField label="Portrait" value={form.portrait} onChange={(portrait) => set('portrait', portrait)} />
                    <div className="form-grid">
                        <Field label="Nom"><input value={form.name} onChange={(event) => set('name', event.target.value)} required /></Field>
                        <Field label="Rôle"><input value={form.role} onChange={(event) => set('role', event.target.value)} /></Field>
                        <Field label="Spécialité"><input value={form.specialty} onChange={(event) => set('specialty', event.target.value)} /></Field>
                        <Field label="E-mail"><input value={form.email} onChange={(event) => set('email', event.target.value)} /></Field>
                        <Field label="Instagram"><input value={form.instagram} onChange={(event) => set('instagram', event.target.value)} /></Field>
                        <Field label="Site"><input value={form.website} onChange={(event) => set('website', event.target.value)} /></Field>
                    </div>
                    <Field label="Biographie"><textarea rows="5" value={form.bio} onChange={(event) => set('bio', event.target.value)} /></Field>
                    <label className="check">
                        <input type="checkbox" checked={Boolean(form.featured)} onChange={(event) => set('featured', event.target.checked)} />
                        Mettre en avant sur l’accueil
                    </label>
                    <div className="form-actions">
                        <button type="submit" className="btn-solid">Enregistrer</button>
                    </div>
                </form>
            </section>
        );
    }

    return (
        <section className="admin-panel">
            <header className="admin-panel-head">
                <div>
                    <h2>Artistes</h2>
                    <p>Portraits, biographies et contacts professionnels.</p>
                </div>
                <button type="button" className="btn-solid" onClick={() => open(null)}>Nouvel artiste</button>
            </header>
            <ul className="admin-cards">
                {artists.map((artist) => (
                    <li key={artist.id}>
                        {artist.portrait ? <img src={artist.portrait} alt="" /> : <span className="thumb-empty" />}
                        <div>
                            <strong>{artist.name}</strong>
                            <span>{artist.specialty || artist.role}</span>
                        </div>
                        <div className="card-meta">{artist.featured ? <em>Accueil</em> : null}</div>
                        <div className="card-actions">
                            <button type="button" onClick={() => open(artist)}>Modifier</button>
                            <button type="button" className="danger" onClick={() => deleteArtist(artist.id)}>Supprimer</button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

const blankActivity = {
    title: '', excerpt: '', content: '', image: '', category: 'Article', date: '', author: 'Elikia Arts', published: false
};

export function ActivitiesModule() {
    const { activities, saveActivity, deleteActivity } = useContent();
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(blankActivity);
    const set = (name, value) => setForm((current) => ({ ...current, [name]: value }));

    const open = (activity) => {
        setEditing(activity?.id || 'new');
        setForm(activity ? { ...blankActivity, ...activity } : { ...blankActivity, date: new Date().toLocaleDateString('fr-FR') });
    };

    const save = (published) => {
        if (!form.title) return;
        saveActivity({ ...form, id: editing === 'new' ? undefined : form.id, published });
        setEditing(null);
    };

    if (editing) {
        return (
            <section className="admin-panel">
                <header className="admin-panel-head">
                    <h2>{editing === 'new' ? 'Nouvelle activité' : 'Modifier l’activité'}</h2>
                    <button type="button" className="btn-quiet" onClick={() => setEditing(null)}>Fermer</button>
                </header>
                <form className="admin-form" onSubmit={(event) => event.preventDefault()}>
                    <ImageField label="Image" value={form.image} onChange={(image) => set('image', image)} />
                    <Field label="Titre"><input value={form.title} onChange={(event) => set('title', event.target.value)} required /></Field>
                    <div className="form-grid">
                        <Field label="Catégorie">
                            <select value={form.category} onChange={(event) => set('category', event.target.value)}>
                                {ACTIVITY_CATEGORIES.map((item) => <option key={item}>{item}</option>)}
                            </select>
                        </Field>
                        <Field label="Date"><input value={form.date} onChange={(event) => set('date', event.target.value)} /></Field>
                        <Field label="Auteur"><input value={form.author} onChange={(event) => set('author', event.target.value)} /></Field>
                    </div>
                    <Field label="Résumé"><textarea rows="3" value={form.excerpt} onChange={(event) => set('excerpt', event.target.value)} /></Field>
                    <Field label="Texte"><textarea rows="6" value={form.content} onChange={(event) => set('content', event.target.value)} /></Field>
                    <div className="form-actions">
                        <button type="button" className="btn-quiet" onClick={() => save(false)}>Brouillon</button>
                        <button type="button" className="btn-solid" onClick={() => save(true)}>Publier</button>
                    </div>
                </form>
            </section>
        );
    }

    return (
        <section className="admin-panel">
            <header className="admin-panel-head">
                <div>
                    <h2>Activités</h2>
                    <p>Expositions, ateliers, vernissages, événements et articles.</p>
                </div>
                <button type="button" className="btn-solid" onClick={() => open(null)}>Nouvelle activité</button>
            </header>
            {activities.length === 0 ? <Empty>Aucune activité.</Empty> : (
                <ul className="admin-cards">
                    {activities.map((item) => (
                        <li key={item.id}>
                            {item.image ? <img src={item.image} alt="" /> : <span className="thumb-empty" />}
                            <div>
                                <strong>{item.title}</strong>
                                <span>{item.category} · {item.date}</span>
                            </div>
                            <div className="card-meta"><em>{item.published ? 'Publié' : 'Brouillon'}</em></div>
                            <div className="card-actions">
                                <button type="button" onClick={() => open(item)}>Modifier</button>
                                <button type="button" className="danger" onClick={() => deleteActivity(item.id)}>Supprimer</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
