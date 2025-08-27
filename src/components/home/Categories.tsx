import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../../data/annonces';

// Icônes pour les catégories (importations simulées)
const categoryIcons = [
  "M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z", // Multimédia
  "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6", // Maison
  "M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z", // Sport
  "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z", // Mode
  "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z", // Jardin
  "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3", // Instruments de musique
  "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z", // Véhicules
  "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M3 7h18", // Immobilier
];

// Images de fond pour les catégories
const categoryImages = [
  "https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg", // Multimédia
  "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg", // Maison
  "https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg", // Sport
  "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg", // Mode
  "https://images.pexels.com/photos/1188560/pexels-photo-1188560.jpeg", // Jardin
  "https://images.pexels.com/photos/164821/pexels-photo-164821.jpeg", // Instruments
  "https://images.pexels.com/photos/1149137/pexels-photo-1149137.jpeg", // Véhicules
  "https://images.pexels.com/photos/1546166/pexels-photo-1546166.jpeg", // Immobilier
];

const Categories: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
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
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Parcourir par Catégories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Trouvez exactement ce que vous cherchez parmi nos catégories soigneusement organisées.
            Des millions d'articles vous attendent !
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {categories.slice(1, 9).map((category, index) => (
            <motion.div
              key={index}
              className="relative h-48 rounded-lg overflow-hidden group cursor-pointer"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <motion.img 
                  src={categoryImages[index]} 
                  alt={category} 
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70 group-hover:from-black/40 group-hover:to-black/80 transition-all duration-300"></div>
              </div>
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white">
                <motion.div 
                  className="w-16 h-16 mb-3 rounded-full bg-[#E60023]/90 flex items-center justify-center"
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(230, 0, 35, 1)' }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d={categoryIcons[index]}
                    />
                  </svg>
                </motion.div>
                <h3 className="text-xl font-bold mb-1">{category}</h3>
                <p className="text-sm opacity-80 text-center">
                  {Math.floor(Math.random() * 15000) + 5000} annonces
                </p>
                
                <motion.button 
                  className="mt-4 px-4 py-1 bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm hover:bg-white hover:text-[#E60023] transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explorer
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.button 
            className="border-2 border-[#E60023] text-[#E60023] hover:bg-[#E60023] hover:text-white py-3 px-8 rounded-md font-bold transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Toutes les catégories
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Categories;
