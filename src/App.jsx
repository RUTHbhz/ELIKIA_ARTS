import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ContentProvider, useContent } from './contexts/ContentContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import ArtworkDetail from './pages/ArtworkDetail';
import Artists from './pages/Artists';
import Journal from './pages/Journal';
import Checkout from './pages/Checkout';
import AdminApp from './admin/AdminApp';
import Contact from './pages/Contact';
import FullGallery from './pages/FullGallery';
import ArtistProfile from './pages/ArtistProfile';
import JournalDetail from './pages/JournalDetail';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import OrderTracking from './pages/OrderTracking';
import DeliveryPanel from './pages/DeliveryPanel';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import './index.css';

// Component to protect routes
const ProtectedRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();
  const { session } = useContent();
  const location = useLocation();

  if (loading) return null;

  if (!currentUser && session?.role !== 'client') {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

const DeliveryRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();

  if (loading) return null;

  if (!currentUser || (currentUser.role !== 'livreur' && currentUser.role !== 'admin')) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function DocumentTitle() {
  const { pathname } = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    if (pathname.startsWith('/admin')) {
      document.title = 'Administration — Elikia Arts';
      return;
    }
    const titles = {
      '/': t.meta.home,
      '/gallery': t.meta.gallery,
      '/artists': t.meta.artists,
      '/journal': t.meta.news,
      '/contact': t.meta.contact
    };
    const match = Object.keys(titles).find((path) => path === pathname)
      || (pathname.startsWith('/artwork/') ? t.meta.artwork : null)
      || (pathname.startsWith('/journal/') ? t.meta.news : null)
      || (pathname.startsWith('/artist/') ? t.meta.artists : null);
    document.title = titles[pathname] || match || 'Elikia Arts';
  }, [pathname, t]);

  return null;
}

function Shell() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <div className="app-container">
      {!isAdmin && <Navbar />}
      {!isAdmin && <CartDrawer />}
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<FullGallery />} />
          <Route path="/artwork/:id" element={<ArtworkDetail />} />
          <Route path="/artists" element={<Artists />} />
          <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
          <Route path="/admin/*" element={<AdminApp />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/a-propos" element={<Navigate to="/" replace />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/artist/:id" element={<ArtistProfile />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:id" element={<JournalDetail />} />
          <Route path="/tracking" element={<OrderTracking />} />
          <Route path="/delivery" element={<DeliveryRoute><DeliveryPanel /></DeliveryRoute>} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
        </Routes>
      </main>
      {!isAdmin && <Footer />}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ContentProvider>
          <AuthProvider>
            <CartProvider>
              <Router>
                <DocumentTitle />
                <Shell />
              </Router>
            </CartProvider>
          </AuthProvider>
        </ContentProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
