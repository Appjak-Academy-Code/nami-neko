import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Grid, List, Plus, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const categories = [
    { id: 'combos', name: 'Combos' },
    { id: 'yakimeshi', name: 'Yakimeshi' },
    { id: 'entradas', name: 'Entradas' },
    { id: 'udon', name: 'Udon' },
    { id: 'makis_empanizados', name: 'Makis Empanizados' },
    { id: 'makis', name: 'Makis' },
    { id: 'makis_dulces', name: 'Makis Dulces' },
    { id: 'temakis', name: 'Temakis' },
    { id: 'onigiris', name: 'Onigiris' },
    { id: 'extras', name: 'Extras' },
    { id: 'bebidas', name: 'Bebidas' },
];

const menuItems = [
    // Yakimeshi
    { category: 'yakimeshi', name: 'Yakimeshi Yasai', description: 'Zanahoria, Calabaza, Cebolla, Arroz', price: '$70', image: '/assets/menu.jpg' },
    { category: 'yakimeshi', name: 'Yakimeshi Chikin', description: 'Zanahoria, Calabaza, Cebolla, Pollo, Arroz', price: '$80', image: '/assets/menu.jpg' },
    { category: 'yakimeshi', name: 'Yakimeshi Ebi', description: 'Zanahoria, Calabaza, Cebolla, Camarón, Arroz', price: '$85', image: '/assets/platillos/yakimeshi_ebi.jpg' },
    { category: 'yakimeshi', name: 'Yakimeshi Niku', description: 'Zanahoria, Calabaza, Cebolla, Arrachera, Arroz', price: '$85', image: '/assets/menu.jpg' },
    { category: 'yakimeshi', name: 'Yakimeshi Mixto', description: 'Zanahoria, Calabaza, Cebolla, Arrachera, Pollo, Camarón, Arroz', price: '$95', image: '/assets/platillos/yakimeshi_mixto.jpg', popular: true },

    // Entradas
    { category: 'entradas', name: 'Kushiagues Banana (6)', description: 'Rodajas De Plátano Macho Empanizados', price: '$60', image: '/assets/platillos/kushiagues_banana.jpg' },
    { category: 'entradas', name: 'Kushiagues Queso (5)', description: 'Cubos De Queso Empanizados', price: '$90', image: '/assets/platillos/kushiagues_quesito.jpg', popular: true },
    { category: 'entradas', name: 'Kushiagues Ebi (5)', description: 'Camarones Corte Mariposa Empanizados', price: '$90', image: '/assets/platillos/kushiagues_ebi.jpg' },
    { category: 'entradas', name: 'Kushiagues Ebi Phila (5)', description: 'Camarones Corte Mariposa Rellenos De Arroz Y Philadelphia Empanizados', price: '$115', image: '/assets/platillos/kushiagues_ebi_phila.jpg' },

    // Udon
    { category: 'udon', name: 'Udon Sencillo', description: 'Pasta Udon Con Verduras A La Plancha, Salsa De Anguila. Elige: Pollo / Camarón / Arrachera', price: '$105', image: '/assets/platillos/udon_sencillo.jpg' },
    { category: 'udon', name: 'Udon Especial', description: 'Pasta Udon Con Verduras, Salsa De Anguila, Cangrejo, Salmón, Arrachera y Camarón.', price: '$150', image: '/assets/platillos/udon_especial.jpg' },

    // Makis Empanizados
    { category: 'makis_empanizados', name: 'Sae Crunch', description: 'D: Aguacate, Phila, Pepino, Surimi. F: Empanizado', price: '$85', image: '/assets/platillos/sae_crunch.jpg' },
    { category: 'makis_empanizados', name: 'Chikin Crunch', description: 'D: Aguacate, Phila, Pepino, Pollo. F: Empanizado', price: '$95', image: '/assets/menu.jpg' },
    { category: 'makis_empanizados', name: 'Ebi Crunch', description: 'D: Aguacate, Phila, Pepino, Camarón. F: Empanizado', price: '$95', image: '/assets/platillos/ebi_crunch.jpg', popular: true },
    { category: 'makis_empanizados', name: 'Tuna Crunch', description: 'D: Aguacate, Phila, Pepino, Atún. F: Empanizado', price: '$100', image: '/assets/platillos/tuna_crunch.jpg' },
    { category: 'makis_empanizados', name: 'Niku Crunch', description: 'D: Aguacate, Phila, Pepino, Arrachera. F: Empanizado', price: '$100', image: '/assets/menu.jpg' },
    { category: 'makis_empanizados', name: 'Banana Crunch', description: 'D: Aguacate, Phila, Pepino, Camarón. F: Plátano Frito, Empanizado', price: '$105', image: '/assets/platillos/banana_crunch.jpg' },
    { category: 'makis_empanizados', name: 'Double Crunch', description: 'D: Phila, Aguacate, Queso Gouda, Pollo empanizado. F: Empanizado', price: '$115', image: '/assets/platillos/double_crunch.jpg' },
    { category: 'makis_empanizados', name: 'Arrachera Crunch', description: 'D: Aguacate, Phila, Queso Gouda, Pollo. F: Arrachera, Empanizado', price: '$130', image: '/assets/menu.jpg' },
    { category: 'makis_empanizados', name: 'Guiyu Crunch', description: 'D: Aguacate, Phila, Cangrejo, Camarón. F: Salmón, Empanizado', price: '$150', image: '/assets/menu.jpg' },

    // Temakis
    { category: 'temakis', name: 'Temaki Surimi', description: 'Cono con Pepino, Phila, Aguacate y Surimi', price: '$45', image: '/assets/platillos/temaki.jpg' },
    { category: 'temakis', name: 'Temaki Camarón', description: 'Cono con Pepino, Phila, Aguacate y Camarón', price: '$45', image: '/assets/platillos/temaki.jpg' },
    { category: 'temakis', name: 'Temaki Cangrejo', description: 'Cono con Pepino, Phila, Aguacate y Cangrejo', price: '$55', image: '/assets/platillos/temaki.jpg' },
    { category: 'temakis', name: 'Temaki Arrachera', description: 'Cono con Pepino, Phila, Aguacate y Arrachera', price: '$55', image: '/assets/platillos/temaki.jpg' },
    { category: 'temakis', name: 'Temaki Atún', description: 'Cono con Pepino, Phila, Aguacate y Atún', price: '$55', image: '/assets/platillos/temaki.jpg' },
    { category: 'temakis', name: 'Temaki Salmón', description: 'Cono con Pepino, Phila, Aguacate y Salmón', price: '$60', image: '/assets/platillos/temaki.jpg' },

    // Makis
    { category: 'makis', name: 'Tanjun Maki', description: 'D: Aguacate, Phila, Pepino. F: Ajonjolí', price: '$65', image: '/assets/platillos/tanjun_maki.jpg' },
    { category: 'makis', name: 'Yasai Maki', description: 'D: Aguacate, Phila, Pepino, Zanahoria. F: Ajonjolí', price: '$65', image: '/assets/platillos/yasai_maki.jpg' },
    { category: 'makis', name: 'California Maki', description: 'D: Aguacate, Phila, Pepino, Surimi. F: Ajonjolí', price: '$75', image: '/assets/platillos/california_maki.jpg' },
    { category: 'makis', name: 'Ebi Maki', description: 'D: Aguacate, Phila, Pepino, Camarón. F: Ajonjolí', price: '$85', image: '/assets/platillos/ebi_maki.jpg' },
    { category: 'makis', name: 'Ebi Sae Maki', description: 'D: Aguacate, Phila, Surimi, Camarón. F: Ajonjolí', price: '$90', image: '/assets/menu.jpg' },
    { category: 'makis', name: 'Kani Maki', description: 'D: Aguacate, Phila, Pepino, Cangrejo. F: Ajonjolí', price: '$90', image: '/assets/menu.jpg' },
    { category: 'makis', name: 'Sake Maki', description: 'D: Aguacate, Phila, Pepino, Salmón. F: Ajonjolí', price: '$95', image: '/assets/menu.jpg' },
    { category: 'makis', name: 'Tuna Maki', description: 'D: Aguacate, Phila, Pepino, Atún. F: Furikake Salmón', price: '$105', image: '/assets/platillos/tuna_maki.jpg' },
    { category: 'makis', name: 'Furikake Maki', description: 'D: Aguacate, Phila, Masago, Atún, Salmón. F: Furikake De Salmón', price: '$135', image: '/assets/menu.jpg' },
    { category: 'makis', name: 'Guiyu Maki', description: 'D: Aguacate, Phila, Masago, Camarón, Atún. F: Salmón', price: '$150', image: '/assets/menu.jpg' },

    // Onigiris
    { category: 'onigiris', name: 'Tanjun Onigiri', description: 'Relleno De Philadelphia Y Pepino', price: '$60', image: '/assets/platillos/tanjun_onigiri.jpg' },
    { category: 'onigiris', name: 'Ebi Sae Onigiri', description: 'Relleno de Philadelphia, Surimi Y Camarón', price: '$80', image: '/assets/menu.jpg' },
    { category: 'onigiris', name: 'Niku Onigiri', description: 'Relleno De Philadelphia, Arrachera, Pollo Y Empanizado', price: '$85', image: '/assets/menu.jpg' },

    // Makis Dulces
    { category: 'makis_dulces', name: 'Kyuri Maki', description: 'D: Aguacate, Phila, Surimi, Camarón. F: Pepino', price: '$95', image: '/assets/menu.jpg' },
    { category: 'makis_dulces', name: 'Banana Maki', description: 'D: Aguacate, Phila, Pepino, Camarón. F: Plátano Frito', price: '$95', image: '/assets/platillos/banana_maki.jpg' },
    { category: 'makis_dulces', name: 'Avokado Maki', description: 'D: Phila, Pepino, Surimi, Camarón. F: Aguacate', price: '$105', image: '/assets/menu.jpg' },
    { category: 'makis_dulces', name: 'Ichigo Maki', description: 'D: Aguacate, Phila, Pepino, Camarón. F: Fresa', price: '$105', image: '/assets/platillos/ichigo_maiki.jpg' },
    { category: 'makis_dulces', name: 'Furutsu Maki', description: 'D: Aguacate, Phila, Cangrejo, Fresa. F: Plátano Frito', price: '$120', image: '/assets/menu.jpg' },
    { category: 'makis_dulces', name: 'Beri Maki', description: 'D: Phila, Frambuesa, Zarzamora, Masago, Salmón. F: Alga Por Fuera', price: '$135', image: '/assets/platillos/beri_maki.jpg' },
    { category: 'makis_dulces', name: 'Shifudo Maki', description: 'D: Aguacate, Phila, Camarón, Salmón, Cangrejo, Masago, Atún. F: Alga Por Fuera', price: '$160', image: '/assets/menu.jpg' },

    // Extras
    { category: 'extras', name: 'Ensalada', description: 'Pepino, Lechuga, Zanahoria, furikake de camarón, salsa de anguila. Elige: Pollo / Arrachera / Camarón', price: '$75', image: '/assets/menu.jpg' },
    { category: 'extras', name: 'Aderezo Extra', description: 'Porción extra', price: '$10', image: '/assets/menu.jpg' },
    { category: 'extras', name: 'Kushiague Banana (pz)', description: 'Pieza individual', price: '$12', image: '/assets/menu.jpg' },
    { category: 'extras', name: 'Kushiague Queso (pz)', description: 'Pieza individual', price: '$22', image: '/assets/menu.jpg' },
    { category: 'extras', name: 'Kushiague Ebi (pz)', description: 'Pieza individual', price: '$22', image: '/assets/menu.jpg' },

    // Bebidas
    { category: 'bebidas', name: 'Refresco', description: 'Sabor a elegir', price: '$25', image: '/assets/menu.jpg' },
    { category: 'bebidas', name: 'Agua Sabor', description: 'Sabor del día', price: '$25', image: '/assets/menu.jpg' },
    { category: 'bebidas', name: 'Mogu Mogu', description: 'Bebida con nata de coco', price: '$45', image: '/assets/menu.jpg' },

    // Combos
    { category: 'combos', name: 'Combo 1', description: '1 Yakimeshi Yasai + 1 Tanjun/Yasai Maki + 1 Bebida', price: '$119', image: '/assets/menu.jpg', popular: true },
    { category: 'combos', name: 'Combo 2', description: '1 Yakimeshi Mixto + 1 Sake Maki/Ebi Crunch + 1 Bebida', price: '$179', image: '/assets/menu.jpg', popular: true },
    { category: 'combos', name: 'Combo Udon', description: '1 Udon Sencillo + 1 Kushiagues Banana', price: '$129', image: '/assets/menu.jpg' },
    { category: 'combos', name: 'Combo Yakimeshi', description: '1 Yakimeshi Mixto + 1 Kushiagues Queso', price: '$159', image: '/assets/menu.jpg' },
    { category: 'combos', name: 'Combo Kushiagues', description: '1 Banana + 1 Queso + 1 Ebi', price: '$189', image: '/assets/platillos/combo_kushiagues.jpg' },
    { category: 'combos', name: 'Combo 3', description: '2 Rollitos (Ebi Sae/Sake/Ebi Crunch/Chikin Crunch) + 2 Yakimeshi Mixto + 1 Kushiagues Queso', price: '$389', image: '/assets/menu.jpg' },
];

const MenuImage = ({ src, alt, className }) => {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <div className={`relative overflow-hidden ${className}`}>
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-10">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="text-2xl"
                    >
                        🍣
                    </motion.div>
                </div>
            )}
            <img
                src={src}
                alt={alt}
                className={`w-full h-full object-cover transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                onLoad={() => setIsLoading(false)}
            />
        </div>
    );
};

const MenuSection = ({ viewMode, setViewMode }) => {
    const [activeCategory, setActiveCategory] = useState('combos');
    const [selectedImage, setSelectedImage] = useState(null);
    const [isImageLoading, setIsImageLoading] = useState(true);
    // const [viewMode, setViewMode] = useState('grid'); // Removed local state
    const { addToCart } = useCart();

    const filteredItems = menuItems.filter(item => item.category === activeCategory);

    const handleAddToCart = (item) => {
        const price = parseInt(item.price.replace('$', ''));
        // Only pass the necessary properties, don't spread the whole item
        addToCart({
            name: item.name,
            price: price,
            image: item.image,
            description: item.description,
            category: item.category
        }, 1);
    };

    return (
        <section id="menu" className="py-20 bg-white relative overflow-hidden">
            {/* Floating Emojis */}
            <motion.div
                animate={{
                    y: [-15, 15, -15],
                    rotate: [0, 10, 0]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 left-10 text-5xl opacity-20 pointer-events-none"
            >
                🍣
            </motion.div>
            <motion.div
                animate={{
                    y: [20, -20, 20],
                    rotate: [0, -15, 0]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-40 right-20 text-4xl opacity-20 pointer-events-none"
            >
                🥟
            </motion.div>
            <motion.div
                animate={{
                    y: [-10, 10, -10],
                    x: [-5, 5, -5]
                }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-40 left-1/4 text-4xl opacity-20 pointer-events-none"
            >
                🍙
            </motion.div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-10">
                    <h2 className="text-4xl md:text-5xl font-display font-black text-sushi-dark mb-4">
                        NUESTRO MENÚ
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto mb-8">
                        Descubre nuestra selección de platillos preparados con los ingredientes más frescos y un toque de creatividad.
                    </p>

                    {/* View Toggle */}
                    <div className="inline-flex bg-gray-100 rounded-full p-1 mb-8">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${viewMode === 'grid'
                                ? 'bg-white text-sushi-dark shadow-sm'
                                : 'text-gray-500 hover:text-sushi-dark'
                                }`}
                        >
                            <Grid size={18} />
                            Tarjetas
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${viewMode === 'list'
                                ? 'bg-white text-sushi-dark shadow-sm'
                                : 'text-gray-500 hover:text-sushi-dark'
                                }`}
                        >
                            <List size={18} />
                            Clásica
                        </button>
                    </div>
                </div>

                {viewMode === 'grid' ? (
                    <>
                        {/* Categories (Grid Mode Only) */}
                        <div className="flex flex-wrap justify-center gap-3 mb-12">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveCategory(cat.id)}
                                    className={`px-5 py-2 rounded-full font-bold text-sm md:text-base transition-all whitespace-nowrap ${activeCategory === cat.id
                                        ? 'bg-sushi-orange text-white shadow-lg scale-105'
                                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                        }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>

                        {/* Grid View */}
                        <motion.div
                            layout
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            <AnimatePresence mode='popLayout'>
                                {filteredItems.map((item) => (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.3 }}
                                        key={`${item.category}-${item.name}`}
                                        className="group bg-white rounded-3xl p-4 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 flex flex-col cursor-pointer"
                                        onClick={() => {
                                            setIsImageLoading(true);
                                            setSelectedImage(item);
                                        }}
                                    >
                                        <div className="rounded-2xl mb-4 h-48 shrink-0 overflow-hidden">
                                            <MenuImage
                                                src={item.image}
                                                alt={item.name}
                                                className="w-full h-full transform group-hover:scale-110 transition-transform duration-500"
                                            />
                                            {item.popular && (
                                                <span className="absolute top-3 right-3 bg-sushi-orange text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                                                    POPULAR
                                                </span>
                                            )}
                                        </div>
                                        <div className="px-2 flex flex-col flex-grow">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-xl font-bold text-sushi-dark leading-tight">{item.name}</h3>
                                                <span className="text-lg font-bold text-sushi-orange whitespace-nowrap ml-2">{item.price}</span>
                                            </div>
                                            <p className="text-gray-500 text-sm mb-4 line-clamp-3 flex-grow">
                                                {item.description}
                                            </p>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleAddToCart(item);
                                                }}
                                                className="w-full py-2 rounded-xl border border-gray-200 font-bold text-sm text-gray-600 hover:bg-sushi-dark hover:text-white hover:border-sushi-dark transition-colors mt-auto flex items-center justify-center gap-2"
                                            >
                                                <Plus size={16} />
                                                Agregar
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    </>
                ) : (
                    /* List View (Classic) */
                    <div className="max-w-4xl mx-auto space-y-12">
                        {categories.map((cat) => {
                            const catItems = menuItems.filter(item => item.category === cat.id);
                            if (catItems.length === 0) return null;

                            return (
                                <div key={cat.id} className="scroll-mt-24" id={`cat-${cat.id}`}>
                                    <h3 className="text-2xl font-display font-black text-sushi-dark mb-6 border-b-2 border-sushi-orange/20 pb-2 inline-block">
                                        {cat.name}
                                    </h3>
                                    <div className="grid gap-6">
                                        {catItems.map((item) => (
                                            <div
                                                key={`${item.category}-${item.name}`}
                                                className="flex gap-4 md:gap-6 items-start group cursor-pointer"
                                                onClick={() => {
                                                    setIsImageLoading(true);
                                                    setSelectedImage(item);
                                                }}
                                            >
                                                {/* Optional: Small Image in List View */}
                                                <div className="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-xl overflow-hidden bg-gray-100">
                                                    <MenuImage
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                    />
                                                </div>
                                                <div className="flex-grow border-b border-gray-100 pb-6 group-last:border-0">
                                                    <div className="flex justify-between items-baseline mb-1">
                                                        <h4 className="text-lg md:text-xl font-bold text-sushi-dark">{item.name}</h4>
                                                        <div className="flex items-center gap-4">
                                                            <span className="text-lg font-bold text-sushi-orange">{item.price}</span>
                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    handleAddToCart(item);
                                                                }}
                                                                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sushi-dark hover:bg-sushi-orange hover:text-white transition-colors"
                                                            >
                                                                <Plus size={18} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                <div className="text-center mt-12">
                    <a href="/assets/Carta Menu Nami Neko Sushi.pdf" target="_blank" rel="noopener noreferrer" className="text-sushi-orange font-bold hover:underline">
                        Ver menú completo en PDF &rarr;
                    </a>
                </div>
            </div>

            {/* Image Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-[95vw] max-h-[90vh] w-auto bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col"
                        >
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors backdrop-blur-md"
                            >
                                <X size={24} />
                            </button>

                            <div className="flex-1 overflow-hidden bg-gray-100 flex items-center justify-center relative min-h-[200px]">
                                {isImageLoading && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                            className="text-4xl"
                                        >
                                            🍣
                                        </motion.div>
                                    </div>
                                )}
                                <img
                                    src={selectedImage.image}
                                    alt={selectedImage.name}
                                    className={`max-w-full max-h-[60vh] md:max-h-[70vh] w-auto object-contain transition-opacity duration-300 ${isImageLoading ? 'opacity-0' : 'opacity-100'}`}
                                    onLoad={() => setIsImageLoading(false)}
                                />
                            </div>

                            <div className="p-6 bg-white shrink-0">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-2xl font-display font-black text-sushi-dark">
                                        {selectedImage.name}
                                    </h3>
                                    <span className="text-xl font-bold text-sushi-orange">
                                        {selectedImage.price}
                                    </span>
                                </div>
                                <p className="text-gray-500 mb-6">
                                    {selectedImage.description}
                                </p>
                                <button
                                    onClick={() => {
                                        handleAddToCart(selectedImage);
                                        setSelectedImage(null);
                                    }}
                                    className="w-full py-3 rounded-xl bg-sushi-dark text-white font-bold hover:bg-sushi-orange transition-colors flex items-center justify-center gap-2"
                                >
                                    <Plus size={20} />
                                    Agregar al carrito
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default MenuSection;
