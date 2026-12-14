import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useContent } from '../../contexts/ContentContext';
import { useLanguage } from '../../context/LanguageContext';
import './ContactSection.css';

const ContactSection = () => {
    const { t } = useLanguage();
    const copy = t.contact;
    const { settings: site, addMessage } = useContent();
    const [params] = useSearchParams();
    const [status, setStatus] = useState('idle');
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        type: params.get('sujet') || 'message',
        artwork: params.get('oeuvre') || '',
        message: params.get('oeuvre') ? `${copy.artwork} : ${params.get('oeuvre')}` : ''
    });

    const onChange = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const onSubmit = async (event) => {
        event.preventDefault();
        addMessage(form);
        setStatus('sent');
        setForm({ name: '', email: '', phone: '', type: 'message', artwork: '', message: '' });
    };

    const email = site?.email || 'contact@elikia-art.com';

    return (
        <section className="contact-section container animate-fade" id="contact-home">
            <div className="section-header">
                <p className="eyebrow">{copy.kicker}</p>
                <h2 className="serif">{copy.title}</h2>
                <p>{copy.text}</p>
            </div>

            <div className="contact-section-grid">
                <div className="contact-info-blocks">
                    <div className="info-block">
                        <h4 className="serif">{copy.studio}</h4>
                        <p>{site?.addressLine1 || 'Goma, Nord-Kivu'}</p>
                        <p>{site?.addressLine2 || 'République démocratique du Congo'}</p>
                    </div>
                    <div className="info-block">
                        <h4 className="serif">{copy.direct}</h4>
                        <p>{email}</p>
                        <p>{site?.phone || '+243 000 000 000'}</p>
                    </div>
                </div>

                <form className="contact-section-form" onSubmit={onSubmit}>
                    <div className="input-group">
                        <label htmlFor="contact-name">{copy.name}</label>
                        <input id="contact-name" name="name" type="text" value={form.name} onChange={onChange} required />
                    </div>
                    <div className="input-group">
                        <label htmlFor="contact-email">{copy.email}</label>
                        <input id="contact-email" name="email" type="email" value={form.email} onChange={onChange} required />
                    </div>
                    <div className="input-group">
                        <label htmlFor="contact-phone">{copy.phone}</label>
                        <input id="contact-phone" name="phone" type="tel" value={form.phone} onChange={onChange} />
                    </div>
                    <div className="input-group">
                        <label htmlFor="contact-type">{copy.type}</label>
                        <select id="contact-type" name="type" value={form.type} onChange={onChange}>
                            {Object.entries(copy.types).map(([value, label]) => (
                                <option key={value} value={value}>{label}</option>
                            ))}
                        </select>
                    </div>
                    {form.artwork && (
                        <div className="input-group">
                            <label htmlFor="contact-artwork">{copy.artwork}</label>
                            <input id="contact-artwork" name="artwork" type="text" value={form.artwork} onChange={onChange} />
                        </div>
                    )}
                    <div className="input-group">
                        <label htmlFor="contact-message">{copy.message}</label>
                        <textarea id="contact-message" name="message" rows="5" value={form.message} onChange={onChange} required />
                    </div>
                    <button className="btn btn-primary btn-block" type="submit" disabled={status === 'sending'}>
                        {status === 'sending' ? copy.sending : copy.send}
                    </button>
                    {status === 'sent' && <p className="form-note">{copy.sent}</p>}
                    {status === 'error' && (
                        <p className="form-note">
                            {copy.error} <a href={`mailto:${email}`}>{email}</a>
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
};

export default ContactSection;
