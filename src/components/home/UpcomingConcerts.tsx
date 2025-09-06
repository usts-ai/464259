import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { upcomingConcerts, genres } from '../../data/concertsData';

const UpcomingConcerts: React.FC = () => {
  const [activeGenre, setActiveGenre] = useState<string>('Tous');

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

  const filteredConcerts = activeGenre === 'Tous' 
    ? upcomingConcerts
    : upcomingConcerts.filter(concert => concert.genre === activeGenre);

  return (
    <section className="py-20 bg-gradient-to-b from-[#120822] to-[#190e2e]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-8">
            <div>
              <span className="inline-block mb-4 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-full px-4 py-1 text-sm font-medium text-pink-500">
                À ne pas manquer
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Concerts à venir
              </h2>
              <p className="text-gray-300 max-w-2xl">
                Réservez vos places dès maintenant pour ces événements exclusifs et vivez des moments uniques avec vos artistes préférés.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 lg:mt-0 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-medium px-6 py-2 rounded-full hover:bg-white/20 transition-all duration-300"
            >
              Voir tous les concerts
            </motion.button>
          </div>

          {/* Genres filter */}
          <div className="overflow-x-auto whitespace-nowrap pb-4 scrollbar-hide">
            <div className="flex space-x-2">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveGenre('Tous')}
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  activeGenre === 'Tous'
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Tous
              </motion.button>
              {genres.slice(0, 8).map((genre) => (
                <motion.button
                  key={genre}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveGenre(genre)}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${
                    activeGenre === genre
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {genre}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredConcerts.map((concert) => (
            <motion.div
              key={concert.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg border border-white/10"
            >
              <div className="relative">
                <img
                  src={concert.imageUrl}
                  alt={concert.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-0 inset-x-0 p-4">
                  <span className="inline-block bg-black/70 text-white text-xs font-medium px-3 py-1 rounded-full">
                    {concert.genre}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{concert.title}</h3>
                <p className="text-gray-300 mb-4">{concert.artist}</p>

                <div className="flex justify-between items-center mb-4 text-sm">
                  <div className="flex items-center text-gray-300">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      ></path>
                    </svg>
                    {concert.date}
                  </div>
                  <div className="flex items-center text-gray-300">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      ></path>
                    </svg>
                    {concert.time}
                  </div>
                </div>

                <p className="text-gray-300 text-sm mb-5 line-clamp-2">
                  {concert.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-white font-bold">{concert.price}</span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium px-5 py-2 rounded-full shadow-lg hover:shadow-pink-500/30 transition-all duration-300 text-sm"
                  >
                    Réserver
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

export default UpcomingConcerts;
