import React from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt } from 'react-icons/fa';
import { categories, localisations } from '../../data/annonces';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="relative min-h-[600px] md:min-h-[500px] flex items-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div 
          className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30 z-10"
          style={{ mixBlendMode: 'multiply' }}
        ></div>
        <motion.img
          src="https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg"
          alt="BonTroc - Échangez facilement"
          className="w-full h-full object-cover"
          initial={{ y: 0 }}
          animate={{ 
            y: [0, -15, 0],
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut" 
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-20">
        <motion.div 
          className="max-w-3xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            variants={itemVariants}
          >
            <span className="block">Achetez et Vendez</span> 
            <span className="text-[#E60023]">Près de Chez Vous</span>
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-white mb-8"
            variants={itemVariants}
          >
            Des millions d'annonces à portée de main
          </motion.p>

          <motion.div 
            className="bg-white p-4 md:p-6 rounded-lg shadow-lg"
            variants={itemVariants}
          >
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
              <div className="flex-1 relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <FaSearch size={18} />
                </div>
                <input 
                  type="text"
                  placeholder="Que recherchez-vous ?"
                  className="w-full pl-10 pr-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#E60023]"
                />
              </div>
              
              <div className="flex-1 relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <FaMapMarkerAlt size={18} />
                </div>
                <select 
                  className="w-full pl-10 pr-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#E60023] appearance-none bg-white"
                >
                  {localisations.map((localisation, index) => (
                    <option key={index} value={localisation}>
                      {localisation}
                    </option>
                  ))}
                </select>
              </div>

              <motion.button 
                className="bg-[#E60023] hover:bg-[#D00020] text-white py-3 px-8 rounded-md font-bold transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Rechercher
              </motion.button>
            </div>
            
            <div className="mt-4 flex flex-wrap gap-2">
              {categories.slice(1, 7).map((category, index) => (
                <motion.span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-[#E60023] hover:text-white cursor-pointer transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.span>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            className="mt-8 flex justify-center space-x-8"
            variants={itemVariants}
          >
            <div className="text-center text-white">
              <div className="text-3xl font-bold">10M+</div>
              <div className="text-sm opacity-80">Annonces</div>
            </div>
            <div className="text-center text-white">
              <div className="text-3xl font-bold">25M+</div>
              <div className="text-sm opacity-80">Utilisateurs</div>
            </div>
            <div className="text-center text-white">
              <div className="text-3xl font-bold">100%</div>
              <div className="text-sm opacity-80">Sécurisé</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Wave effect at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10 text-white">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" fill="#ffffff" preserveAspectRatio="none" className="w-full h-16 md:h-20">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,42.7C672,32,768,32,864,42.7C960,53,1056,75,1152,80C1248,85,1344,75,1392,69.3L1440,64L1440,100L1392,100C1344,100,1248,100,1152,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
