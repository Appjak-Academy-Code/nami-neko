import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Instagram, Facebook, MessageCircle } from 'lucide-react';

const LocationSection = () => {
    const whatsappNumber = '522212969068';
    const whatsappMessage = encodeURIComponent('Hola Nami Neko, quisiera hacer un pedido 🍣');
    const whatsappLink = `whatsapp://send?phone=${whatsappNumber}&text=${whatsappMessage}`;

    return (
        <section id="location" className="py-20 bg-sushi-rice relative overflow-hidden">
            {/* Floating Emojis */}
            <motion.div
                animate={{
                    y: [-20, 20, -20],
                    rotate: [0, 15, 0]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 text-5xl opacity-20 pointer-events-none"
            >
                🍱
            </motion.div>
            <motion.div
                animate={{
                    y: [15, -15, 15],
                    x: [-10, 10, -10]
                }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute bottom-20 left-10 text-4xl opacity-20 pointer-events-none"
            >
                🥢
            </motion.div>
            <motion.div
                animate={{
                    y: [-10, 10, -10],
                    rotate: [0, -10, 0]
                }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute top-1/2 right-1/4 text-4xl opacity-20 pointer-events-none"
            >
                🍜
            </motion.div>

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
                <div>
                    <h2 className="text-4xl md:text-5xl font-display font-black text-sushi-dark mb-8">
                        VISÍTANOS
                    </h2>

                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="bg-sushi-orange/10 p-3 rounded-full text-sushi-orange">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-sushi-dark mb-2">Ubicación</h3>
                                <p className="text-gray-600">
                                    Calle 6 Nte. 1007, Santiago Xicotenco,<br />
                                    72810 San Andrés Cholula, Pue.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-sushi-green/10 p-3 rounded-full text-sushi-green">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-sushi-dark mb-2">Horario</h3>
                                <p className="text-gray-600">
                                    Lunes - Domingo<br />
                                    4:00 PM - 9:30 PM
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-sushi-dark/10 p-3 rounded-full text-sushi-dark">
                                <MessageCircle size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-sushi-dark mb-2">Contacto</h3>

                                <div className="flex flex-col gap-3 items-start">
                                    <a
                                        href={whatsappLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#128C7E] transition-all hover:scale-105 shadow-lg shadow-green-500/20"
                                    >
                                        <MessageCircle size={20} />
                                        Pedir por WhatsApp
                                    </a>

                                    <div className="flex gap-3 w-full sm:w-auto">
                                        <a
                                            href="https://www.instagram.com/naminekosushi/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-pink-500/20"
                                        >
                                            <Instagram size={20} />
                                            <span className="hidden sm:inline">Instagram</span>
                                        </a>
                                        <a
                                            href="https://www.facebook.com/naminekosushi"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#1877F2] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#166fe5] transition-all hover:scale-105 shadow-lg shadow-blue-500/20"
                                        >
                                            <Facebook size={20} />
                                            <span className="hidden sm:inline">Facebook</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500 relative group">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.498862874747!2d-98.29358362402095!3d19.04176495294576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cfc63821731613%3A0x6666666666666666!2sC.%206%20Nte.%201007%2C%20Santiago%20Xicotenco%2C%2072810%20San%20Andr%C3%A9s%20Cholula%2C%20Pue.!5e0!3m2!1sen!2smx!4v1701630000000!5m2!1sen!2smx"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Ubicación Nami Neko"
                        className="pointer-events-none"
                    ></iframe>
                    <a
                        href="https://www.google.com/maps/place/Nami+Neko+Sushi/@19.0539659,-98.2924949,17z/data=!4m15!1m8!3m7!1s0x85cfc633f637067d:0xea22722fa64b13b2!2sCalle+6+Nte.+1007,+Santiago+Xicotenco,+72810+San+Andr%C3%A9s+Cholula,+Pue.!3b1!8m2!3d19.0539659!4d-98.2924949!16s%2Fg%2F11c2jyd5gb!3m5!1s0x85cfc7fc3651efcd:0xafa76cd58d683bf3!8m2!3d19.0539659!4d-98.2924949!16s%2Fg%2F11yd5cz2hh?entry=ttu&g_ep=EgoyMDI1MTEzMC4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center"
                        aria-label="Abrir ubicación en Google Maps"
                    >
                        <span className="opacity-0 group-hover:opacity-100 bg-white text-sushi-dark px-4 py-2 rounded-full font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                            Ver en Google Maps 🗺️
                        </span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default LocationSection;
