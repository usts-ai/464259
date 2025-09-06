import React from 'react';
import { motion } from 'framer-motion';
import { liveConcerts } from '../../data/concertsData';

const LiveConcerts: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section className="py-20 bg-gradient-to-b from-black to-[#120822]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="inline-block mb-4 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-full px-4 py-1 text-sm font-medium text-pink-500">
            En direct maintenant
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Concerts en direct
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Ne manquez pas ces performances en direct de vos artistes préférés. Rejoignez des milliers de fans et vivez l'expérience comme si vous y étiez.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {liveConcerts.map((concert) => (
            <motion.div
              key={concert.id}
              variants={itemVariants}
              className="relative overflow-hidden rounded-2xl shadow-xl group"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent z-10" />
              
              {/* Live Badge */}
              <div className="absolute top-4 left-4 z-20 flex items-center space-x-2">
                <span className="flex h-3 w-3">
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  </span>
                </span>
                <span className="text-white text-xs font-semibold bg-black/50 backdrop-blur-sm py-1 px-2 rounded-full">EN DIRECT</span>
              </div>
              
              {/* Viewers count */}
              <div className="absolute top-4 right-4 z-20">
                <span className="text-white text-xs font-semibold bg-black/50 backdrop-blur-sm py-1 px-2 rounded-full">
                  {concert.viewers.toLocaleString('fr-FR')} spectateurs
                </span>
              </div>
              
              {/* Image */}
              <div className="aspect-w-16 aspect-h-9 w-full">
                <img 
                  src={concert.imageUrl} 
                  alt={concert.title} 
                  className="w-full h-[300px] object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              
              {/* Content */}
              <div className="absolute bottom-0 inset-x-0 z-20 p-6">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                  {concert.title}
                </h3>
                <p className="text-gray-200 mb-3">
                  {concert.artist} • {concert.genre}
                </p>
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                  {concert.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold">{concert.price}</span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium px-5 py-2 rounded-full shadow-lg hover:shadow-pink-500/30 transition-all duration-300 text-sm"
                  >
                    Rejoindre maintenant
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LiveConcerts;
