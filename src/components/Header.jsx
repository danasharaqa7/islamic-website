import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuIcon, XIcon, ChevronDownIcon } from './Icons';
import logoSvg from '../assets/logo.svg';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navLinks = [
        { name: 'الرئيسية', path: '/' },
        { name: 'عن الشركة', path: '/about', subMenu: [
            { name: 'من نحن', path: '/about/who-we-are' },
            { name: 'أعضاء مجلس الإدارة', path: '/about/board-members' },
            { name: 'قيمنا', path: '/about/our-values' },
        ]},
        { name: 'منتجاتنا', path: '/products' },
        { name: 'الوصفات', path: '/recipes' },
        { name: 'المركز الإعلامي', path: '/media', subMenu: [
            { name: 'أخبار الشركة', path: '/media/news' },
            { name: 'معرض الصور', path: '/media/image-gallery' },
            { name: 'معرض الفيديو', path: '/media/video-gallery' },
        ]},
        { name: 'الوظائف', path: '/careers' },
        { name: 'تواصل معنا', path: '/contact' }
    ];

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
        window.scrollTo(0, 0);
    }

    const NavItem = ({ item }) => {
        const [isHovered, setIsHovered] = useState(false);
        const location = useLocation();
        const isActive = location.pathname.startsWith(item.path) && item.path !== '/';
        const isHomeActive = item.path === '/' && location.pathname === '/';

        return (
            <div className="relative" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
                <NavLink 
                    to={item.path} 
                    className={`flex items-center space-x-2 space-x-reverse font-medium text-lg transition-colors duration-300 ${ (isActive || isHomeActive) ? 'text-gold' : 'text-beige hover:text-gold'}`}
                >
                    <span>{item.name}</span>
                    {item.subMenu && <ChevronDownIcon />}
                </NavLink>
                <AnimatePresence>
                    {isHovered && item.subMenu && (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }} 
                            animate={{ opacity: 1, y: 0 }} 
                            exit={{ opacity: 0, y: 10 }} 
                            className="absolute top-full right-0 mt-2 w-56 bg-dark-red/90 backdrop-blur-lg rounded-lg shadow-xl py-2 z-50"
                        >
                            {item.subMenu.map(subItem => (
                                <Link 
                                    key={subItem.name} 
                                    to={subItem.path} 
                                    onClick={closeMobileMenu} 
                                    className="block w-full text-right px-4 py-2 text-beige hover:bg-gold hover:text-dark-red transition-colors"
                                >
                                    {subItem.name}
                                </Link>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    };

    return (
        <>
            <motion.header 
                className="sticky top-0 left-0 right-0 z-40 transition-all duration-300 bg-dark-red/90 backdrop-blur-lg shadow-lg" 
                initial={{ y: -100 }} 
                animate={{ y: 0 }} 
                transition={{ duration: 0.5, ease: 'easeOut' }}
            >
                <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                    <Link to="/" onClick={closeMobileMenu} className="cursor-pointer">
                        <img src={logoSvg} alt="شعار الشركة الإسلامية" className="h-32 w-auto" />
                    </Link>
                    <nav className="hidden lg:flex items-center space-x-12 space-x-reverse">
                        {navLinks.map((link) => <NavItem key={link.name} item={link} />)}
                    </nav>
                    <div className="lg:hidden">
                        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-beige focus:outline-none">
                            <MenuIcon />
                        </button>
                    </div>
                </div>
            </motion.header>
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div 
                        className="fixed inset-0 bg-dark-red/95 backdrop-blur-lg z-50 lg:hidden" 
                        initial={{ x: '100%' }} 
                        animate={{ x: 0 }} 
                        exit={{ x: '100%' }} 
                        transition={{ type: 'tween', ease: 'circOut' }}
                    >
                        <div className="flex justify-end p-6">
                            <button onClick={closeMobileMenu} className="text-beige"><XIcon /></button>
                        </div>
                        <nav className="flex flex-col items-center justify-start h-full pt-10 space-y-6 overflow-y-auto">
                            {navLinks.map((link) => (
                                <div key={link.name} className="text-center">
                                    <Link to={link.path} onClick={closeMobileMenu} className="text-beige text-2xl font-bold hover:text-gold transition-colors duration-300">
                                        {link.name}
                                    </Link>
                                    {link.subMenu && (
                                        <div className="mt-2 space-y-2">
                                            {link.subMenu.map(subItem => (
                                                <Link 
                                                    key={subItem.name} 
                                                    to={subItem.path} 
                                                    onClick={closeMobileMenu} 
                                                    className="block text-beige/80 text-lg hover:text-gold"
                                                >
                                                    {subItem.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}