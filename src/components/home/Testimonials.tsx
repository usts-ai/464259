import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../../data/concertsData';

const Testimonials: React.FC = () => {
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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  // Function to generate stars based on rating
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-500'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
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
            Témoignages
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ce que disent nos utilisateurs
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Découvrez ce que notre communauté pense de l'expérience de streaming live sur notre plateforme.
          </p>
        </motion.div>

        {/* Background decorative elements */}
        <div className="absolute left-0 right-0 w-full pointer-events-none overflow-hidden">
          <div className="relative">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: `${Math.random() * 100}%`, 
                  y: `${Math.random() * 50}%`, 
                  opacity: 0.2 
                }}
                animate={{ 
                  y: [`${Math.random() * 50}%`, `${Math.random() * 50 + 10}%`],
                  opacity: [0.2, 0.3, 0.2],
                }}
                transition={{
                  duration: Math.random() * 5 + 10,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="absolute rounded-full bg-gradient-to-r from-purple-600/20 to-pink-500/20"
                style={{
                  width: `${Math.random() * 300 + 100}px`,
                  height: `${Math.random() * 300 + 100}px`,
                  filter: 'blur(50px)'
                }}
              />
            ))}
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-white font-bold">{testimonial.name}</h3>
                  <div className="flex mt-1">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                <span className="text-4xl text-pink-500 font-serif">"</span>
              </div>
              <p className="text-gray-300 italic">"{testimonial.comment}"</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-gray-300">
            Rejoignez notre communauté de passionnés de musique live et profitez d'une expérience de concert unique.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium px-8 py-3 rounded-full shadow-lg hover:shadow-pink-500/30 transition-all duration-300"
          >
            Créer un compte gratuitement
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
