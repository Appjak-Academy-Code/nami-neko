import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ReservationModal from './ReservationModal';

const HeroSection = ({ onViewMenu }) => {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  return (
    <>
      <ReservationModal isOpen={isReservationOpen} onClose={() => setIsReservationOpen(false)} />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-sushi-rice pt-24 md:pt-0">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 right-10 w-32 h-32 bg-sushi-orange/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              y: [0, 30, 0],
              rotate: [0, -5, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-20 left-10 w-48 h-48 bg-sushi-green/20 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-8 md:gap-12 items-center py-8 md:py-0">
          <div className="text-center md:text-left">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block py-1 px-3 rounded-full bg-sushi-orange/10 text-sushi-orange font-bold text-sm mb-4 md:mb-6"
            >
              🍣 El mejor sushi de Cholula
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-7xl font-display font-black leading-tight mb-4 md:mb-6"
            >
              ROLLS WITH <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sushi-orange to-red-500">
                ATTITUDE
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8 max-w-lg mx-auto md:mx-0"
            >
              Una experiencia extrovertida y deliciosa. Sabores que explotan y un ambiente que te atrapa.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <button
                onClick={onViewMenu}
                className="bg-sushi-dark text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-sushi-orange transition-all hover:scale-105 shadow-lg hover:shadow-sushi-orange/30"
              >
                Ver Menú Completo
              </button>
              <button
                onClick={() => setIsReservationOpen(true)}
                className="bg-white text-sushi-dark border-2 border-sushi-dark px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-gray-50 transition-all hover:scale-105"
              >
                Reservar Mesa
              </button>
            </motion.div>
          </div>

          <div className="relative mt-8 md:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="relative z-10"
            >
              <div className="aspect-square bg-gradient-to-br from-sushi-orange to-red-500 rounded-full opacity-10 absolute inset-0 blur-2xl transform scale-90 translate-y-10"></div>
              <img
                src="/assets/logo.jpg"
                alt="Sushi Hero"
                className="relative z-10 w-full h-auto object-cover rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
            </motion.div>

            {/* Floating Emojis - Only animations, no parallax */}
            <motion.div
              animate={{
                y: [-10, 10, -10],
                rotate: [0, 5, 0]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 text-5xl md:text-6xl"
            >
              🥢
            </motion.div>
            <motion.div
              animate={{
                y: [10, -10, 10],
                rotate: [0, -5, 0]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-5 -left-5 text-5xl md:text-6xl"
            >
              🥑
            </motion.div>
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, 10, 0]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-1/4 -left-8 text-4xl md:text-5xl"
            >
              🍱
            </motion.div>
            <motion.div
              animate={{
                y: [0, 20, 0],
                x: [0, 5, 0]
              }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute bottom-1/4 -right-8 text-4xl md:text-5xl"
            >
              🍜
            </motion.div>
            <motion.div
              animate={{
                y: [-5, 15, -5],
                x: [-5, 5, -5]
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-1/2 left-0 text-3xl md:text-4xl"
            >
              🍚
            </motion.div>
            <motion.div
              animate={{
                y: [5, -20, 5],
                rotate: [0, 15, 0]
              }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute top-10 right-1/4 text-3xl md:text-4xl"
            >
              🦐
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
