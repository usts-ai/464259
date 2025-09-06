import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black bg-opacity-90 backdrop-blur-sm py-2 shadow-lg'
          : 'bg-gradient-to-b from-black via-black/60 to-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <div className="text-white font-bold text-xl md:text-2xl tracking-wider flex items-center">
              <span className="text-pink-500 mr-1">LIVE</span>
              <span>STAGE</span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hidden md:flex items-center space-x-8"
          >
            {['Accueil', 'Concerts', 'Artistes', 'Comment ça marche', 'Tarifs'].map((item, index) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="text-white text-sm lg:text-base font-medium hover:text-pink-400 transition-colors duration-200"
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-2 px-6 rounded-full font-medium text-sm shadow-lg hover:shadow-pink-500/30 transition-all duration-200"
            >
              Connexion
            </motion.button>
          </motion.nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-white p-2 focus:outline-none focus:ring-2 focus:ring-pink-500 rounded-md"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{
          opacity: isMenuOpen ? 1 : 0,
          height: isMenuOpen ? 'auto' : 0,
          display: isMenuOpen ? 'block' : 'none'
        }}
        transition={{ duration: 0.3 }}
        className="md:hidden bg-black/95 backdrop-blur-md shadow-xl"
      >
        <div className="container mx-auto px-4 py-4">
          <nav className="flex flex-col space-y-4">
            {['Accueil', 'Concerts', 'Artistes', 'Comment ça marche', 'Tarifs'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white hover:text-pink-400 py-2 transition-colors duration-200 border-b border-white/10"
              >
                {item}
              </a>
            ))}
            <button className="mt-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 px-6 rounded-full font-medium text-sm shadow-lg hover:shadow-pink-500/30 transition-all duration-200">
              Connexion
            </button>
          </nav>
        </div>
      </motion.div>
    </header>
  );
};

export default Header;
