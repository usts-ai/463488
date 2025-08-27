import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaMapMarkerAlt, FaRegHeart, FaEye } from 'react-icons/fa';
import { annonces, Annonce } from '../../data/annonces';

const PopularAnnouncements: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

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

  const renderCard = (annonce: Annonce) => {
    const isFavorite = favorites.includes(annonce.id);
    const isHovered = hoveredCard === annonce.id;

    return (
      <motion.div 
        key={annonce.id}
        className="rounded-lg overflow-hidden shadow-lg bg-white h-full flex flex-col"
        variants={itemVariants}
        onMouseEnter={() => setHoveredCard(annonce.id)}
        onMouseLeave={() => setHoveredCard(null)}
        whileHover={{ 
          y: -5,
          boxShadow: '0 15px 30px rgba(0,0,0,0.1)'
        }}
      >
        {/* Card image */}
        <div className="relative h-48 overflow-hidden">
          <motion.img 
            src={annonce.images[0]} 
            alt={annonce.titre} 
            className="w-full h-full object-cover"
            animate={{ 
              scale: isHovered ? 1.05 : 1
            }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black/30"></div>
          
          {/* Category tag */}
          <span className="absolute top-4 left-4 bg-[#E60023] text-white px-3 py-1 rounded-full text-xs">
            {annonce.categorie}
          </span>
          
          {/* Favorite button */}
          <button 
            className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md transition-colors"
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(annonce.id);
            }}
          >
            {isFavorite ? 
              <FaHeart className="text-[#E60023]" size={16} /> : 
              <FaRegHeart size={16} />
            }
          </button>

          {/* Price tag */}
          <div className="absolute bottom-4 right-4 bg-white font-bold px-3 py-2 rounded-md shadow-md">
            {annonce.prix} €
          </div>
        </div>
        
        {/* Card content */}
        <div className="p-4 flex-grow">
          <h3 className="font-bold text-lg mb-2 line-clamp-2">{annonce.titre}</h3>
          
          <div className="flex items-center text-sm text-gray-500 mb-3">
            <FaMapMarkerAlt className="mr-1" size={14} />
            <span>{annonce.localisation}</span>
            <span className="mx-2">•</span>
            <span>{annonce.date}</span>
          </div>
          
          <p className="text-gray-600 line-clamp-3 mb-3">
            {annonce.description}
          </p>
        </div>
        
        {/* Card footer */}
        <div className="p-4 border-t border-gray-100 flex justify-between items-center">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-white font-semibold">
              {annonce.vendeur.charAt(0)}
            </div>
            <span className="ml-2 text-sm">{annonce.vendeur}</span>
          </div>
          <div className="flex items-center text-gray-500 text-sm">
            <FaEye className="mr-1" size={14} />
            <span>{annonce.vues}</span>
          </div>
        </div>

        {/* Hover overlay with CTA */}
        <motion.div 
          className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center p-5 text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ pointerEvents: isHovered ? 'auto' : 'none' }}
        >
          <h3 className="font-bold text-xl mb-2 text-center">{annonce.titre}</h3>
          <p className="mb-4 text-sm text-center opacity-90">État : {annonce.etat}</p>
          <motion.button 
            className="bg-[#E60023] hover:bg-[#D00020] text-white py-2 px-6 rounded-full font-bold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir l'annonce
          </motion.button>
        </motion.div>
      </motion.div>
    );
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Annonces Populaires</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez les annonces les plus consultées par notre communauté. 
            Trouvez des offres exceptionnelles à ne pas manquer !
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {annonces.slice(0, 8).map(renderCard)}
        </motion.div>

        <div className="text-center mt-12">
          <motion.button 
            className="bg-[#E60023] hover:bg-[#D00020] text-white py-3 px-8 rounded-md font-bold transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir plus d'annonces
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default PopularAnnouncements;
