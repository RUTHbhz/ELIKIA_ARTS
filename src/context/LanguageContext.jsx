import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(() => localStorage.getItem('elikia-lang') || 'fr');

    useEffect(() => {
        localStorage.setItem('elikia-lang', lang);
        document.documentElement.lang = lang;
    }, [lang]);

    const t = translations[lang] || translations.fr;

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
