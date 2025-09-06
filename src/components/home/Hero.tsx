import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, 0.05, -0.01, 0.9]
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Ambient background with moving gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-900/30 to-black z-10" />
        <div 
          className="absolute inset-0 opacity-60 bg-[url('https://images.unsplash.com/photo-1499364615650-ec38552f4f34?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2672&q=80')] bg-cover bg-center"
          style={{ filter: 'brightness(0.4)' }}
        />
        
        {/* Animated gradient overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0.4, 0.6, 0.4],
            transition: { 
              duration: 8, 
              repeat: Infinity,
              repeatType: "reverse" 
            }
          }}
          className="absolute inset-0 bg-gradient-to-tr from-purple-900/20 via-pink-600/20 to-blue-900/20 z-20"
        />
        
        {/* Particle-like lights effect */}
        <div className="absolute inset-0 bg-black/10 z-20">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white/80"
              initial={{
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5 + 0.3,
                scale: Math.random() * 1 + 0.5
              }}
              animate={{
                opacity: [null, 0.8, 0.3],
                scale: [null, Math.random() * 1 + 1, Math.random() * 0.5 + 0.5],
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-30 container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center h-screen text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div
            variants={itemVariants}
            className="inline-block mb-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full px-4 py-1 text-sm font-medium text-white"
          >
            La musique live, partout, à tout moment
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Vivez l'<span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">expérience</span> des concerts comme si vous y étiez
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto"
          >
            Accédez aux meilleures performances live de vos artistes préférés depuis chez vous, avec une qualité sonore et visuelle exceptionnelle.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium px-8 py-4 rounded-full shadow-lg hover:shadow-pink-500/30 transition-all duration-300"
            >
              Découvrir les concerts
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-sm border border-white/30 text-white font-medium px-8 py-4 rounded-full shadow-lg hover:bg-white/20 transition-all duration-300"
            >
              Comment ça marche
            </motion.button>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="mt-16 flex items-center justify-center"
          >
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <motion.img
                  key={i}
                  whileHover={{ y: -5 }}
                  src={`https://images.unsplash.com/photo-${1500000000000 + i * 100000}?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=120&q=80`}
                  alt={`User ${i + 1}`}
                  className="w-10 h-10 rounded-full border-2 border-black object-cover"
                />
              ))}
            </div>
            <div className="ml-4 text-white/90 text-sm">
              <span className="font-bold">+2.5M</span> utilisateurs satisfaits
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ 
            opacity: [0, 1, 0], 
            y: [0, 10, 0],
            transition: { 
              duration: 2, 
              repeat: Infinity, 
              delay: 1 
            }
          }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/70"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
