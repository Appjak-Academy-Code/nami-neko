import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, MapPin, Phone, Instagram, Facebook, MessageCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Layout = ({ children }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isHoveringCTA, setIsHoveringCTA] = useState(false);
    const { cartCount, setIsCartOpen } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Menú', href: '#menu' },
        { name: 'Ubicación', href: '#location' },
        { name: 'Contacto', href: '#location' }, // Pointing to location section for contact
    ];

    const whatsappNumber = '522212969068';
    const whatsappMessage = encodeURIComponent('Hola Nami Neko, quisiera hacer un pedido 🍣');
    const whatsappLink = `whatsapp://send?phone=${whatsappNumber}&text=${whatsappMessage}`;

    return (
        <div className="min-h-screen flex flex-col overflow-x-hidden">
            <nav
                className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
                    }`}
            >
                <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
                    <a href="#" className="block w-32 sm:w-40 md:w-48 lg:w-56 hover:scale-105 transition-transform">
                        <img src="/assets/titulo.png" alt="NAMI NEKO" className="w-full h-auto" />
                    </a>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sushi-dark font-bold text-xl hover:text-sushi-orange transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}

                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative p-2 text-sushi-dark hover:text-sushi-orange transition-colors"
                        >
                            <ShoppingBag size={24} />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-sushi-orange text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={() => setIsHoveringCTA(true)}
                            onMouseLeave={() => setIsHoveringCTA(false)}
                            className={`px-8 py-3 rounded-full font-bold text-lg transition-all shadow-lg flex items-center gap-2 ${isHoveringCTA
                                ? 'bg-[#25D366] text-white hover:shadow-green-500/30 scale-105'
                                : 'bg-sushi-dark text-white hover:shadow-sushi-orange/30'
                                }`}
                        >
                            <AnimatePresence mode='wait'>
                                {isHoveringCTA ? (
                                    <motion.span
                                        key="whatsapp"
                                        initial={{ y: 10, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -10, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="flex items-center gap-2"
                                    >
                                        <MessageCircle size={20} />
                                        Enviar Whats
                                    </motion.span>
                                ) : (
                                    <motion.span
                                        key="pedir"
                                        initial={{ y: 10, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -10, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        Pedir Ahora
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-2 sm:gap-4">
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative p-1.5 sm:p-2 text-sushi-dark"
                        >
                            <ShoppingBag size={20} className="sm:w-6 sm:h-6" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-sushi-orange text-white text-xs font-bold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[10px] sm:text-xs">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <button
                            className="text-sushi-dark p-1"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <Menu size={24} className="sm:w-7 sm:h-7" />
                        </button>
                    </div>
                </div>

                {/* Mobile Nav */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl"
                        >
                            <div className="flex flex-col p-6 space-y-6">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        className="text-2xl font-bold text-sushi-dark"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </a>
                                ))}
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-[#25D366] text-white px-6 py-3 rounded-full font-bold text-lg text-center flex items-center justify-center gap-2"
                                >
                                    <MessageCircle size={24} />
                                    Enviar Whats
                                </a>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            <main className="flex-grow">
                {children}
            </main>

            <footer className="bg-sushi-dark text-white py-12">
                <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
                    <div>
                        <div className="w-40 md:w-48 mb-6">
                            <img src="/assets/titulo.png" alt="NAMI NEKO" className="w-full h-auto brightness-0 invert" />
                        </div>
                        <p className="text-gray-400 max-w-xs">
                            Sushi con actitud. Sabores frescos, ambiente divertido.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4">Contacto</h4>
                        <div className="space-y-2 text-gray-400">
                            <p className="flex items-center gap-2"><MapPin size={18} /> San Andrés Cholula, Pue.</p>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4">Síguenos</h4>
                        <div className="flex space-x-4">
                            <a href="https://www.instagram.com/naminekosushi/" target="_blank" rel="noopener noreferrer" className="hover:text-sushi-orange transition-colors"><Instagram /></a>
                            <a href="https://www.facebook.com/naminekosushi" target="_blank" rel="noopener noreferrer" className="hover:text-sushi-orange transition-colors"><Facebook /></a>
                        </div>
                    </div>
                </div>
                <div className="container mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
                    © {new Date().getFullYear()} Nami Neko Sushi. Todos los derechos reservados.
                </div>
            </footer>
        </div>
    );
};

export default Layout;
