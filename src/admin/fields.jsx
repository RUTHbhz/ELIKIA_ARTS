import { useState } from 'react';
import { readImageFile } from '../services/contentStore';

export function Field({ label, children }) {
    return (
        <label className="field">
            <span>{label}</span>
            {children}
        </label>
    );
}

export function ImageField({ label, value, onChange }) {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const pick = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        setBusy(true);
        setError('');
        try {
            onChange(await readImageFile(file));
        } catch {
            setError('Cette image n’a pas pu être lue.');
        } finally {
            setBusy(false);
        }
    };

    return (
        <label className="field">
            <span>{label}</span>
            {value ? <img src={value} alt="" className="field-preview" /> : null}
            <input type="file" accept="image/*" onChange={pick} />
            {busy ? <small>Préparation de l’image…</small> : null}
            {error ? <small className="field-error">{error}</small> : null}
        </label>
    );
}

export function Empty({ children }) {
    return <p className="admin-empty">{children}</p>;
}
