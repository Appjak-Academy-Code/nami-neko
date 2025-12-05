import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Share2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const promotions = [
    {
        id: 'combo-pareja',
        name: 'Combo Pareja',
        description: '2 Rollitos a elegir + 2 Yakimeshi Mixto + 1 Kushiagues Queso + 2 Bebidas',
        price: 299,
        image: '/assets/promociones/combo_pareja.png',
        validUntil: 'Válido todo Diciembre 2025',
        badge: 'POPULAR',
        items: [
            { name: 'Rollito a elegir', quantity: 2 },
            { name: 'Yakimeshi Mixto', quantity: 2 },
            { name: 'Kushiagues Queso', quantity: 1 },
            { name: 'Bebida', quantity: 2 }
        ]
    },
    {
        id: 'martes-makis',
        name: 'Martes de Makis',
        description: '2x1 en rollitos seleccionados todos los martes',
        price: null, // Variable pricing
        image: '/assets/promociones/martes_makis.png',
        validUntil: 'Todos los Martes',
        badge: '2x1',
        items: [
            { name: 'Ebi Crunch', quantity: 2 },
            { name: 'Sake Maki', quantity: 2 },
            { name: 'California Maki', quantity: 2 }
        ],
        note: 'Aplica en: Ebi Crunch, Sake Maki, California Maki'
    },
    {
        id: 'especial-familia',
        name: 'Especial Familia',
        description: '3 Rollitos + 3 Yakimeshi Mixto + 2 Kushiagues + 4 Bebidas',
        price: 599,
        image: '/assets/promociones/especial_familia.png',
        validUntil: 'Disponible todo el mes',
        badge: '4-5 PERSONAS',
        items: [
            { name: 'Rollito a elegir', quantity: 3 },
            { name: 'Yakimeshi Mixto', quantity: 3 },
            { name: 'Kushiagues variados', quantity: 2 },
            { name: 'Bebida', quantity: 4 }
        ]
    }
];

const PromotionsSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedPromo, setSelectedPromo] = useState(null);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const { addToCart } = useCart();
    const autoPlayRef = useRef(null);

    // Auto-play carousel
    useEffect(() => {
        if (isAutoPlaying) {
            autoPlayRef.current = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % promotions.length);
            }, 5000);
        }
        return () => {
            if (autoPlayRef.current) {
                clearInterval(autoPlayRef.current);
            }
        };
    }, [isAutoPlaying]);

    const handlePrevious = () => {
        setIsAutoPlaying(false);
        setCurrentIndex((prev) => (prev - 1 + promotions.length) % promotions.length);
    };

    const handleNext = () => {
        setIsAutoPlaying(false);
        setCurrentIndex((prev) => (prev + 1) % promotions.length);
    };

    const handleAddToCart = (promo) => {
        addToCart({
            name: promo.name,
            price: promo.price || 0,
            image: promo.image,
            description: promo.description,
            category: 'promociones'
        }, 1);
    };

    const handleShareWhatsApp = (promo) => {
        const message = `🍣 *${promo.name}* - Nami Neko Sushi\n\n${promo.description}\n${promo.price ? `💰 $${promo.price}` : ''}\n📅 ${promo.validUntil}\n\n¡Ordena ahora! 👇\nhttps://nami-neko.web.app`;
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    // Create infinite loop effect by duplicating items
    const extendedPromotions = [...promotions, ...promotions, ...promotions];
    const offset = promotions.length;

    return (
        <section className="py-16 bg-gradient-to-br from-sushi-rice via-white to-sushi-green/10 relative overflow-hidden">
            {/* Decorative Elements */}
            <motion.div
                animate={{
                    y: [-20, 20, -20],
                    rotate: [0, 5, 0]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 text-6xl opacity-10 pointer-events-none"
            >
                🎉
            </motion.div>
            <motion.div
                animate={{
                    y: [15, -15, 15],
                    rotate: [0, -5, 0]
                }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 left-10 text-5xl opacity-10 pointer-events-none"
            >
                🎊
            </motion.div>

            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block"
                    >
                        <span className="inline-block bg-gradient-to-r from-sushi-orange to-red-500 text-white px-6 py-2 rounded-full text-sm font-bold mb-4 shadow-lg">
                            ✨ PROMOCIONES DEL MES
                        </span>
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-display font-black text-sushi-dark mb-4">
                        Ofertas Especiales
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Aprovecha nuestras promociones exclusivas y disfruta más por menos
                    </p>
                </div>

                {/* Carousel Container */}
                <div className="relative max-w-7xl mx-auto">
                    {/* Navigation Buttons */}
                    <button
                        onClick={handlePrevious}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-3 rounded-full shadow-xl transition-all hover:scale-110 hidden md:flex items-center justify-center"
                        aria-label="Anterior"
                    >
                        <ChevronLeft className="text-sushi-dark" size={24} />
                    </button>
                    <button
                        onClick={handleNext}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-3 rounded-full shadow-xl transition-all hover:scale-110 hidden md:flex items-center justify-center"
                        aria-label="Siguiente"
                    >
                        <ChevronRight className="text-sushi-dark" size={24} />
                    </button>

                    {/* Carousel */}
                    <div className="overflow-hidden py-4">
                        <motion.div
                            className="flex gap-6"
                            animate={{
                                x: `calc(-${(currentIndex + offset) * (100 / 3)}% - ${(currentIndex + offset) * 1.5}rem)`
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 30
                            }}
                        >
                            {extendedPromotions.map((promo, index) => (
                                <motion.div
                                    key={`${promo.id}-${index}`}
                                    className="flex-shrink-0 w-full md:w-[calc(33.333%-1rem)] cursor-pointer"
                                    onClick={() => setSelectedPromo(promo)}
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                >
                                    <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group">
                                        {/* Image Container */}
                                        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                                            <img
                                                src={promo.image}
                                                alt={promo.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            {/* Badge */}
                                            {promo.badge && (
                                                <div className="absolute top-4 right-4 bg-sushi-orange text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                                                    {promo.badge}
                                                </div>
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className="p-6">
                                            <h3 className="text-2xl font-display font-black text-sushi-dark mb-2">
                                                {promo.name}
                                            </h3>
                                            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                                                {promo.description}
                                            </p>
                                            <div className="flex items-center justify-between mb-4">
                                                {promo.price ? (
                                                    <span className="text-3xl font-black text-sushi-orange">
                                                        ${promo.price}
                                                    </span>
                                                ) : (
                                                    <span className="text-xl font-bold text-sushi-orange">
                                                        Ver detalles
                                                    </span>
                                                )}
                                                <span className="text-xs text-gray-400">
                                                    {promo.validUntil}
                                                </span>
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleAddToCart(promo);
                                                    }}
                                                    className="flex-1 bg-sushi-dark hover:bg-sushi-orange text-white py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                                                >
                                                    <Plus size={18} />
                                                    Agregar
                                                </button>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleShareWhatsApp(promo);
                                                    }}
                                                    className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-xl transition-colors"
                                                    aria-label="Compartir en WhatsApp"
                                                >
                                                    <Share2 size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Indicators */}
                    <div className="flex justify-center gap-2 mt-8">
                        {promotions.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    setCurrentIndex(index);
                                    setIsAutoPlaying(false);
                                }}
                                className={`h-2 rounded-full transition-all ${index === currentIndex
                                        ? 'w-8 bg-sushi-orange'
                                        : 'w-2 bg-gray-300 hover:bg-gray-400'
                                    }`}
                                aria-label={`Ir a promoción ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedPromo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedPromo(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
                        >
                            <button
                                onClick={() => setSelectedPromo(null)}
                                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors backdrop-blur-md"
                            >
                                <X size={24} />
                            </button>

                            <div className="grid md:grid-cols-2 gap-6">
                                {/* Image */}
                                <div className="relative aspect-[3/4] md:aspect-auto overflow-hidden bg-gray-100">
                                    <img
                                        src={selectedPromo.image}
                                        alt={selectedPromo.name}
                                        className="w-full h-full object-cover"
                                    />
                                    {selectedPromo.badge && (
                                        <div className="absolute top-4 right-4 bg-sushi-orange text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                                            {selectedPromo.badge}
                                        </div>
                                    )}
                                </div>

                                {/* Details */}
                                <div className="p-6 flex flex-col">
                                    <h3 className="text-3xl font-display font-black text-sushi-dark mb-3">
                                        {selectedPromo.name}
                                    </h3>
                                    <p className="text-gray-600 mb-4">
                                        {selectedPromo.description}
                                    </p>

                                    {/* Items Included */}
                                    <div className="mb-4">
                                        <h4 className="font-bold text-sushi-dark mb-2">Incluye:</h4>
                                        <ul className="space-y-2">
                                            {selectedPromo.items.map((item, index) => (
                                                <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                                                    <span className="w-6 h-6 bg-sushi-green/20 text-sushi-dark rounded-full flex items-center justify-center text-xs font-bold">
                                                        {item.quantity}
                                                    </span>
                                                    {item.name}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {selectedPromo.note && (
                                        <p className="text-xs text-gray-500 italic mb-4">
                                            {selectedPromo.note}
                                        </p>
                                    )}

                                    <div className="mt-auto">
                                        <div className="flex items-center justify-between mb-4">
                                            {selectedPromo.price ? (
                                                <span className="text-4xl font-black text-sushi-orange">
                                                    ${selectedPromo.price}
                                                </span>
                                            ) : (
                                                <span className="text-lg font-bold text-sushi-orange">
                                                    Precio variable
                                                </span>
                                            )}
                                            <span className="text-sm text-gray-400">
                                                {selectedPromo.validUntil}
                                            </span>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => {
                                                    handleAddToCart(selectedPromo);
                                                    setSelectedPromo(null);
                                                }}
                                                className="flex-1 bg-sushi-dark hover:bg-sushi-orange text-white py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                                            >
                                                <Plus size={20} />
                                                Agregar al carrito
                                            </button>
                                            <button
                                                onClick={() => handleShareWhatsApp(selectedPromo)}
                                                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-bold transition-colors flex items-center gap-2"
                                            >
                                                <Share2 size={20} />
                                                WhatsApp
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default PromotionsSection;
