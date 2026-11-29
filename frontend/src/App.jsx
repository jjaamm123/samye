import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { cn } from './lib/cn';

import Home from './pages/Home';
import Packages from './pages/Packages';
import TourDetails from './pages/TourDetails';
import AdventureDetails from './pages/AdventureDetails';
import CustomTour from './pages/CustomTour';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import ProtectedRoute from './components/ProtectedRoute';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function PublicLayout() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => setShowScrollTop(window.scrollY > 300);
    checkScrollTop();
    window.addEventListener('scroll', checkScrollTop, { passive: true });
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      <Outlet />
      <Footer />

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={cn(
          'fixed right-[calc(1.5rem+env(safe-area-inset-right))] bottom-[calc(1.5rem+env(safe-area-inset-bottom))] z-40 inline-flex size-11 items-center justify-center rounded-full bg-lapis text-white shadow-lg transition-all duration-150 hover:bg-lapis-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer',
          showScrollTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        )}
      >
        <ArrowUp className="size-5" aria-hidden="true" />
      </button>
    </>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/tour/:id" element={<TourDetails />} />
          <Route path="/tours/:id" element={<TourDetails />} />
          <Route path="/adventure/:id" element={<AdventureDetails />} />
          <Route path="/adventures/:id" element={<AdventureDetails />} />
          <Route path="/custom-tour" element={<CustomTour />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
