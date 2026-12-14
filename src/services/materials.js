const MATERIAL_TYPES = [
    { id: 'huile', fr: 'Huile', en: 'Oil', test: /huile/i },
    { id: 'acrylique', fr: 'Acrylique', en: 'Acrylic', test: /acrylique/i },
    { id: 'mixte', fr: 'Techniques mixtes', en: 'Mixed media', test: /mixte/i },
    { id: 'encre', fr: 'Encre et aquarelle', en: 'Ink and watercolour', test: /aquarelle|encre/i },
    { id: 'collage', fr: 'Collage', en: 'Collage', test: /collage/i },
    { id: 'gravure', fr: 'Gravure', en: 'Engraving', test: /gravure/i },
    { id: 'pigment', fr: 'Pigments', en: 'Pigments', test: /pigment/i },
    { id: 'fusain', fr: 'Fusain', en: 'Charcoal', test: /fusain/i },
    { id: 'terre', fr: 'Terre', en: 'Earth', test: /terre/i }
];

export function materialsOf(technique = '') {
    return MATERIAL_TYPES.filter((item) => item.test.test(technique));
}

export function materialFilters(artworks, lang) {
    const present = new Set(artworks.flatMap((art) => materialsOf(art.technique).map((item) => item.id)));
    return MATERIAL_TYPES
        .filter((item) => present.has(item.id))
        .map((item) => ({ id: item.id, label: lang === 'en' ? item.en : item.fr }));
}

export function matchesMaterial(technique, materialId) {
    if (!materialId || materialId === 'tous') return true;
    return materialsOf(technique).some((item) => item.id === materialId);
}
