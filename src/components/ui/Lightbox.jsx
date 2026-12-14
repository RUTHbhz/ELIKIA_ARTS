import { useEffect } from 'react';
import { X } from 'lucide-react';
import './Lightbox.css';

const Lightbox = ({ src, alt, onClose }) => {
    useEffect(() => {
        const onKey = (event) => {
            if (event.key === 'Escape') onClose();
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [onClose]);

    if (!src) return null;

    return (
        <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label={alt}>
            <button type="button" className="lightbox-close" onClick={onClose} aria-label="Fermer">
                <X size={22} />
            </button>
            <img src={src} alt={alt} onClick={(event) => event.stopPropagation()} />
        </div>
    );
};

export default Lightbox;
