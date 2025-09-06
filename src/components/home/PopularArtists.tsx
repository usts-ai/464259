import React from 'react';
import { motion } from 'framer-motion';
import { popularArtists } from '../../data/concertsData';

const PopularArtists: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#190e2e] to-[#0f051d]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="inline-block mb-4 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-full px-4 py-1 text-sm font-medium text-pink-500">
            Les plus populaires
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Artistes tendance
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Découvrez les artistes qui font vibrer notre communauté avec leurs performances exceptionnelles en streaming live.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {popularArtists.map((artist) => (
            <motion.div
              key={artist.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="relative mb-4 rounded-xl overflow-hidden aspect-square">
                <img
                  src={artist.imageUrl}
                  alt={artist.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.button
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      className="opacity-0 group-hover:opacity-100 bg-pink-500 text-white rounded-full w-12 h-12 flex items-center justify-center"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                    </motion.button>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-white text-lg font-bold">{artist.name}</h3>
                <p className="text-gray-400 text-sm">{artist.genre}</p>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-3 px-4 py-1 rounded-full text-white text-sm font-medium border border-pink-500/50 hover:bg-pink-500/20 transition-colors duration-300"
                >
                  Voir les concerts
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-full border border-white/30 text-white hover:bg-white/10 transition-all duration-300"
          >
            Découvrir plus d'artistes
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularArtists;
