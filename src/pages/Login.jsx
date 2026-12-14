import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useContent } from '../contexts/ContentContext';
import './Auth.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const { login: openBackoffice, openSession, users } = useContent();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || '';

    const clientDestination = from && from !== '/' && from !== '/admin' && from !== '/login' ? from : '/profile';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const staff = openBackoffice(email, password);
            if (staff) {
                navigate(staff.role === 'admin' || staff.role === 'editeur' ? '/admin' : '/profile', { replace: true });
                return;
            }

            const userCredential = await login(email, password);
            const { doc, getDoc } = await import('firebase/firestore');
            const { db } = await import('../config/firebase');
            const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
            const role = userDoc.exists() ? userDoc.data().role : 'client';

            if (role === 'admin') {
                const known = users.find((item) => item.email === email.trim());
                openSession(known
                    ? { id: known.id, name: known.name, email: known.email, role: 'admin' }
                    : {
                        id: userCredential.user.uid,
                        name: userCredential.user.displayName || 'Administration',
                        email: userCredential.user.email,
                        role: 'admin'
                    });
                navigate('/admin', { replace: true });
            } else if (role === 'livreur') {
                navigate('/delivery', { replace: true });
            } else {
                navigate(clientDestination, { replace: true });
            }
        } catch (err) {
            console.error("Login error:", err);
            setError('Échec de la connexion. Vérifiez vos identifiants.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card glass animate-fade">
                <header className="auth-header">
                    <h2 className="serif">Connexion</h2>
                    <p>Bon retour parmi nous</p>
                </header>

                {error && <div className="error-message">{error}</div>}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <input
                            type="text"
                            placeholder="E-mail ou identifiant"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="username"
                            required
                        />
                        <input
                            type="password"
                            placeholder="Mot de passe"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-block"
                        disabled={loading}
                    >
                        {loading ? 'Connexion...' : 'Se connecter'}
                    </button>
                </form>

                <div className="auth-footer">
                    Pas encore de compte ?
                    <Link to="/signup">S'inscrire</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
