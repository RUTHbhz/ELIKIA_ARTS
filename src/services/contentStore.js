import { artworks as seedArtworks, artists as seedArtists, stories as seedStories } from '../data/mockData';
import { siteDefaults } from '../data/siteDefaults';

export const STORAGE_KEY = 'elikia-content-v1';
export const SESSION_KEY = 'elikia-admin-session';

export const CATEGORIES = ['Resilience', 'Liberté', 'Identité', 'Exploration'];
export const ACTIVITY_CATEGORIES = ['Exposition', 'Atelier', 'Vernissage', 'Événement', 'Projet', 'Article'];
export const ARTWORK_STATUSES = [
    { value: 'available', label: 'Disponible' },
    { value: 'sold', label: 'Vendue' },
    { value: 'exhibited', label: 'Exposée' }
];

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`);

export const createId = uid;

export function seedState() {
    const artworks = seedArtworks.map((art, index) => ({
        id: String(art.id),
        title: art.title || '',
        description: art.description || '',
        artistId: art.artistId || '',
        artist: art.artist || '',
        image: art.image || '',
        dimensions: art.dimensions || '',
        technique: art.technique || '',
        category: art.theme || 'Identité',
        year: art.year || '',
        price: art.price ?? '',
        status: 'available',
        published: true,
        featured: index < 3
    }));

    const artists = seedArtists.map((artist, index) => ({
        id: String(artist.id),
        name: artist.name || '',
        role: artist.role || '',
        specialty: artist.specialty || '',
        bio: artist.bio || '',
        portrait: artist.portrait || '',
        achievements: artist.achievements || [],
        email: artist.email || '',
        instagram: artist.instagram || '',
        website: artist.website || '',
        featured: index < 3
    }));

    const activities = seedStories.map((story) => ({
        id: String(story.id),
        title: story.title || '',
        excerpt: story.excerpt || '',
        content: story.content || '',
        image: story.image || '',
        category: story.category || 'Article',
        date: story.date || '',
        author: story.author || 'Elikia Arts',
        published: true
    }));

    const media = [
        ...artworks.map((art) => ({ id: uid(), name: art.title, url: art.image, kind: 'oeuvre' })),
        ...artists.map((artist) => ({ id: uid(), name: artist.name, url: artist.portrait, kind: 'portrait' }))
    ].filter((item) => item.url);

    return {
        settings: {
            ...siteDefaults,
            siteName: 'ELIKIA ARTS',
            logo: '',
            heroImage: artworks[0]?.image || '',
            manifestoImage: '/assets/images/art3.jpeg',
            colorPrimary: '#1A6A90',
            colorBackground: '#F6F3EE',
            colorText: '#14181C',
            colorAccent: '#102833'
        },
        artworks,
        artists,
        activities,
        messages: [],
        media,
        users: DEFAULT_USERS.map((user) => ({ ...user }))
    };
}

const DEFAULT_USERS = [
    {
        id: 'admin-1',
        name: 'Administration Elikia',
        email: 'admin@elikia-arts.com',
        role: 'admin',
        password: 'elikia-arts'
    },
    {
        id: 'client-1',
        name: 'ruthbahizi',
        email: 'ruthbahizi',
        role: 'client',
        password: '1234'
    }
];

function withDefaultUsers(users) {
    const list = Array.isArray(users) ? [...users] : [];
    DEFAULT_USERS.forEach((account) => {
        const present = list.some((item) => item.id === account.id || String(item.email || '').toLowerCase() === account.email.toLowerCase());
        if (!present) list.push({ ...account });
    });
    return list;
}

const LEGACY_COLORS = {
    colorPrimary: '#B96F49',
    colorBackground: '#F5F0E8',
    colorText: '#25221F',
    colorAccent: '#293C42'
};

const BRAND_COLORS = {
    colorPrimary: '#1A6A90',
    colorBackground: '#F6F3EE',
    colorText: '#14181C',
    colorAccent: '#102833'
};

function alignBrandColors(settings) {
    const next = { ...settings };
    Object.keys(BRAND_COLORS).forEach((key) => {
        const current = String(next[key] || '').toUpperCase();
        if (!current || current === LEGACY_COLORS[key]) next[key] = BRAND_COLORS[key];
    });
    return next;
}

export function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return seedState();
        const parsed = JSON.parse(raw);
        if (!parsed?.settings || !Array.isArray(parsed.artworks)) return seedState();
        return {
            ...parsed,
            users: withDefaultUsers(parsed.users),
            settings: alignBrandColors(parsed.settings),
            artists: (parsed.artists || []).map((artist) => {
                if (artist.achievements?.length) return artist;
                const source = seedArtists.find((item) => String(item.id) === String(artist.id));
                return source?.achievements ? { ...artist, achievements: source.achievements } : artist;
            })
        };
    } catch {
        return seedState();
    }
}

export function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function readImageFile(file, maxSize = 1400) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        const url = URL.createObjectURL(file);
        image.onload = () => {
            const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(image.width * scale));
            canvas.height = Math.max(1, Math.round(image.height * scale));
            const context = canvas.getContext('2d');
            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            URL.revokeObjectURL(url);
            resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        image.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error('Image illisible'));
        };
        image.src = url;
    });
}
