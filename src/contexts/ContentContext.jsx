import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createId, loadState, saveState, seedState, SESSION_KEY } from '../services/contentStore';

const ContentContext = createContext(null);

const rememberMedia = (media, url, name, kind) => {
    if (!url || media.some((item) => item.url === url)) return media;
    return [{ id: createId(), name: name || 'Image', url, kind, createdAt: Date.now() }, ...media];
};

export const ContentProvider = ({ children }) => {
    const [state, setState] = useState(loadState);
    const [session, setSession] = useState(() => {
        try {
            const raw = sessionStorage.getItem(SESSION_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        const root = document.documentElement;
        const { settings } = state;
        if (settings.colorPrimary) {
            root.style.setProperty('--color-primary', settings.colorPrimary);
            root.style.setProperty('--terracotta', settings.colorPrimary);
            const hex = String(settings.colorPrimary).replace('#', '');
            if (hex.length === 6) {
                const rgb = `${parseInt(hex.slice(0, 2), 16)}, ${parseInt(hex.slice(2, 4), 16)}, ${parseInt(hex.slice(4, 6), 16)}`;
                root.style.setProperty('--color-primary-rgb', rgb);
            }
        }
        if (settings.colorBackground) {
            root.style.setProperty('--color-bg-primary', settings.colorBackground);
            root.style.setProperty('--ivoire', settings.colorBackground);
        }
        if (settings.colorText) {
            root.style.setProperty('--color-text-primary', settings.colorText);
            root.style.setProperty('--charbon', settings.colorText);
        }
        if (settings.colorAccent) {
            root.style.setProperty('--color-accent', settings.colorAccent);
            root.style.setProperty('--bleu', settings.colorAccent);
        }
    }, [state]);

    const commit = (recipe) => {
        setState((current) => {
            const next = recipe(current);
            const clean = { ...next };
            delete clean.persistError;
            try {
                saveState(clean);
                return clean;
            } catch {
                return {
                    ...clean,
                    persistError: 'Le navigateur n’a pas assez de place pour enregistrer toutes les images. Réduisez leur nombre ou leur poids.'
                };
            }
        });
    };

    const api = useMemo(() => {
        const publishedArtworks = state.artworks.filter((item) => item.published);
        const featuredArtworks = publishedArtworks.filter((item) => item.featured);
        const publishedArtists = state.artists;
        const featuredArtists = state.artists.filter((item) => item.featured);
        const publishedActivities = state.activities.filter((item) => item.published);

        return {
            ...state,
            session,
            persistError: state.persistError || '',
            publishedArtworks,
            featuredArtworks: featuredArtworks.length ? featuredArtworks : publishedArtworks.slice(0, 3),
            publishedArtists,
            featuredArtists: featuredArtists.length ? featuredArtists : state.artists.slice(0, 3),
            publishedActivities,
            login(email, password) {
                const key = email.trim().toLowerCase();
                const user = state.users.find((item) => {
                    const emailMatch = String(item.email || '').trim().toLowerCase() === key;
                    const nameMatch = String(item.name || '').trim().toLowerCase() === key;
                    return (emailMatch || nameMatch) && item.password === password;
                });
                if (!user) return null;
                const next = { id: user.id, name: user.name, email: user.email, role: user.role };
                sessionStorage.setItem(SESSION_KEY, JSON.stringify(next));
                setSession(next);
                return next;
            },
            openSession(user) {
                const next = { id: user.id, name: user.name, email: user.email, role: user.role };
                sessionStorage.setItem(SESSION_KEY, JSON.stringify(next));
                setSession(next);
                return next;
            },
            logout() {
                sessionStorage.removeItem(SESSION_KEY);
                setSession(null);
            },
            saveArtwork(artwork) {
                commit((current) => {
                    const artist = current.artists.find((item) => item.id === artwork.artistId);
                    const next = {
                        ...artwork,
                        id: artwork.id || createId(),
                        artist: artist?.name || artwork.artist || '',
                        published: Boolean(artwork.published),
                        featured: Boolean(artwork.featured)
                    };
                    const exists = current.artworks.some((item) => item.id === next.id);
                    return {
                        ...current,
                        artworks: exists
                            ? current.artworks.map((item) => (item.id === next.id ? next : item))
                            : [next, ...current.artworks],
                        media: rememberMedia(current.media, next.image, next.title, 'oeuvre')
                    };
                });
            },
            deleteArtwork(id) {
                commit((current) => ({ ...current, artworks: current.artworks.filter((item) => item.id !== id) }));
            },
            saveArtist(artist) {
                commit((current) => {
                    const next = { ...artist, id: artist.id || createId(), featured: Boolean(artist.featured) };
                    const exists = current.artists.some((item) => item.id === next.id);
                    const artists = exists
                        ? current.artists.map((item) => (item.id === next.id ? next : item))
                        : [next, ...current.artists];
                    const artworks = current.artworks.map((item) => (
                        item.artistId === next.id ? { ...item, artist: next.name } : item
                    ));
                    return {
                        ...current,
                        artists,
                        artworks,
                        media: rememberMedia(current.media, next.portrait, next.name, 'portrait')
                    };
                });
            },
            deleteArtist(id) {
                commit((current) => ({ ...current, artists: current.artists.filter((item) => item.id !== id) }));
            },
            saveActivity(activity) {
                commit((current) => {
                    const next = { ...activity, id: activity.id || createId(), published: Boolean(activity.published) };
                    const exists = current.activities.some((item) => item.id === next.id);
                    return {
                        ...current,
                        activities: exists
                            ? current.activities.map((item) => (item.id === next.id ? next : item))
                            : [next, ...current.activities],
                        media: rememberMedia(current.media, next.image, next.title, 'activite')
                    };
                });
            },
            deleteActivity(id) {
                commit((current) => ({ ...current, activities: current.activities.filter((item) => item.id !== id) }));
            },
            updateSettings(patch) {
                commit((current) => ({ ...current, settings: { ...current.settings, ...patch } }));
            },
            addMessage(message) {
                commit((current) => ({
                    ...current,
                    messages: [{ id: createId(), status: 'nouvelle', createdAt: Date.now(), ...message }, ...current.messages]
                }));
            },
            updateMessage(id, patch) {
                commit((current) => ({
                    ...current,
                    messages: current.messages.map((item) => (item.id === id ? { ...item, ...patch } : item))
                }));
            },
            deleteMessage(id) {
                commit((current) => ({ ...current, messages: current.messages.filter((item) => item.id !== id) }));
            },
            addMedia(item) {
                commit((current) => ({
                    ...current,
                    media: [{ id: createId(), createdAt: Date.now(), ...item }, ...current.media]
                }));
            },
            deleteMedia(id) {
                commit((current) => ({ ...current, media: current.media.filter((item) => item.id !== id) }));
            },
            saveUser(user) {
                commit((current) => {
                    const existing = current.users.find((item) => item.id === user.id);
                    const next = {
                        ...(existing || {}),
                        ...user,
                        id: user.id || createId(),
                        password: user.password || existing?.password || ''
                    };
                    const exists = Boolean(existing);
                    return {
                        ...current,
                        users: exists
                            ? current.users.map((item) => (item.id === next.id ? next : item))
                            : [...current.users, next]
                    };
                });
            },
            deleteUser(id) {
                commit((current) => {
                    const admins = current.users.filter((item) => item.role === 'admin');
                    const target = current.users.find((item) => item.id === id);
                    if (target?.role === 'admin' && admins.length <= 1) return current;
                    return { ...current, users: current.users.filter((item) => item.id !== id) };
                });
            },
            resetContent() {
                const fresh = seedState();
                setState(fresh);
                sessionStorage.removeItem(SESSION_KEY);
                setSession(null);
            }
        };
    }, [state, session]);

    return <ContentContext.Provider value={api}>{children}</ContentContext.Provider>;
};

export const useContent = () => useContext(ContentContext);
