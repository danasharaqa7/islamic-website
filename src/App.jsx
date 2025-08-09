import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// Layout Components
import Header from './components/Header';
import Footer from './components/Footer';

// Page Components
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import RecipesPage from './pages/RecipesPage';
import MediaCenterPage from './pages/MediaCenterPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';

// This component wraps our page content for smooth transitions
const PageWrapper = ({ children }) => {
    const location = useLocation();
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={location.pathname}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
            >
                {children}
            </motion.div>
        </AnimatePresence>
    );
};

export default function App() {
    return (
        <BrowserRouter>
            <Header />
            <main>
                <Routes>
                    {/* ========== هنا تم الإصلاح الرئيسي ========== */}
                    {/* تم دمج المسارين المتضاربين في مسار واحد لكل قسم */}

                    <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
                    
                    {/* مسار واحد فقط لقسم "عن الشركة" يعالج كل الحالات */}
                    <Route path="/about/:subPage?" element={<PageWrapper><AboutPage /></PageWrapper>} />

                    <Route path="/products" element={<PageWrapper><ProductsPage /></PageWrapper>} />
                    <Route path="/recipes" element={<PageWrapper><RecipesPage /></PageWrapper>} />

                    {/* مسار واحد فقط لـ "المركز الإعلامي" يعالج كل الحالات */}
                    <Route path="/media/:subPage?" element={<PageWrapper><MediaCenterPage /></PageWrapper>} />
                    
                    <Route path="/careers" element={<PageWrapper><CareersPage /></PageWrapper>} />
                    <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
                    
                    {/* Fallback Route for any other path */}
                    <Route path="*" element={<PageWrapper><HomePage /></PageWrapper>} />
                </Routes>
            </main>
            <Footer />
        </BrowserRouter>
    );
}