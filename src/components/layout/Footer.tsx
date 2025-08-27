import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { categories } from '../../data/annonces';

const Footer: React.FC = () => {
  // Animation variants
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
      transition: {
        duration: 0.5
      }
    }
  };

  const socialVariants = {
    hover: {
      scale: 1.2,
      transition: { duration: 0.3 }
    }
  };

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* About */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-4 text-[#E60023]">BonTroc</h3>
            <p className="mb-4 text-gray-300">
              BonTroc est la plateforme de référence pour acheter et vendre 
              entre particuliers partout en France. Simple, pratique et sécurisé.
            </p>
            <div className="flex space-x-4">
              <motion.a href="#" variants={socialVariants} whileHover="hover" className="text-gray-300 hover:text-[#E60023]">
                <FaFacebook size={24} />
              </motion.a>
              <motion.a href="#" variants={socialVariants} whileHover="hover" className="text-gray-300 hover:text-[#E60023]">
                <FaTwitter size={24} />
              </motion.a>
              <motion.a href="#" variants={socialVariants} whileHover="hover" className="text-gray-300 hover:text-[#E60023]">
                <FaInstagram size={24} />
              </motion.a>
              <motion.a href="#" variants={socialVariants} whileHover="hover" className="text-gray-300 hover:text-[#E60023]">
                <FaLinkedin size={24} />
              </motion.a>
              <motion.a href="#" variants={socialVariants} whileHover="hover" className="text-gray-300 hover:text-[#E60023]">
                <FaYoutube size={24} />
              </motion.a>
            </div>
          </motion.div>

          {/* Categories */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-semibold mb-4">Catégories populaires</h3>
            <ul className="space-y-2">
              {categories.slice(1, 7).map((category, index) => (
                <li key={index}>
                  <motion.a 
                    href="#" 
                    className="text-gray-300 hover:text-[#E60023] transition-colors duration-200 block"
                    whileHover={{ x: 5, color: '#E60023' }}
                  >
                    {category}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-[#E60023] transition-colors duration-200 block"
                  whileHover={{ x: 5, color: '#E60023' }}
                >
                  Déposer une annonce
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-[#E60023] transition-colors duration-200 block"
                  whileHover={{ x: 5, color: '#E60023' }}
                >
                  Recherche avancée
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-[#E60023] transition-colors duration-200 block"
                  whileHover={{ x: 5, color: '#E60023' }}
                >
                  Mon compte
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-[#E60023] transition-colors duration-200 block"
                  whileHover={{ x: 5, color: '#E60023' }}
                >
                  Messages
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-[#E60023] transition-colors duration-200 block"
                  whileHover={{ x: 5, color: '#E60023' }}
                >
                  Favoris
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-[#E60023] transition-colors duration-200 block"
                  whileHover={{ x: 5, color: '#E60023' }}
                >
                  Comment ça marche
                </motion.a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-semibold mb-4">Contact & Support</h3>
            <ul className="space-y-2">
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-[#E60023] transition-colors duration-200 block"
                  whileHover={{ x: 5, color: '#E60023' }}
                >
                  Centre d'aide
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-[#E60023] transition-colors duration-200 block"
                  whileHover={{ x: 5, color: '#E60023' }}
                >
                  Signaler un problème
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-[#E60023] transition-colors duration-200 block"
                  whileHover={{ x: 5, color: '#E60023' }}
                >
                  À propos de nous
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-[#E60023] transition-colors duration-200 block"
                  whileHover={{ x: 5, color: '#E60023' }}
                >
                  Conditions d'utilisation
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-[#E60023] transition-colors duration-200 block"
                  whileHover={{ x: 5, color: '#E60023' }}
                >
                  Politique de confidentialité
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-[#E60023] transition-colors duration-200 block"
                  whileHover={{ x: 5, color: '#E60023' }}
                >
                  Nous contacter
                </motion.a>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Download app section */}
        <motion.div 
          className="border-t border-gray-700 mt-8 pt-8 flex flex-wrap justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-4 md:mb-0">
            <h4 className="text-lg font-semibold mb-2">Téléchargez notre application</h4>
            <p className="text-gray-400">Disponible sur iOS et Android</p>
          </div>
          <div className="flex space-x-4">
            <motion.button 
              className="bg-gray-800 hover:bg-gray-700 text-white py-2 px-4 rounded-lg flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.6,13.4C17.6,14.5,18.5,15.4,19.6,15.4C20.7,15.4,21.6,14.5,21.6,13.4C21.6,12.3,20.7,11.4,19.6,11.4C18.5,11.4,17.6,12.3,17.6,13.4M16.8,9C16.8,10.1,17.7,11,18.8,11C19.9,11,20.8,10.1,20.8,9C20.8,7.9,19.9,7,18.8,7C17.7,7,16.8,7.9,16.8,9M13.4,16.8C12.3,16.8,11.4,17.7,11.4,18.8C11.4,19.9,12.3,20.8,13.4,20.8C14.5,20.8,15.4,19.9,15.4,18.8C15.4,17.7,14.5,16.8,13.4,16.8M14.2,3.2C13.1,3.2,12.2,4.1,12.2,5.2C12.2,6.3,13.1,7.2,14.2,7.2C15.3,7.2,16.2,6.3,16.2,5.2C16.2,4.1,15.3,3.2,14.2,3.2M9,16.8C7.9,16.8,7,17.7,7,18.8C7,19.9,7.9,20.8,9,20.8C10.1,20.8,11,19.9,11,18.8C11,17.7,10.1,16.8,9,16.8M9.8,3.2C8.7,3.2,7.8,4.1,7.8,5.2C7.8,6.3,8.7,7.2,9.8,7.2C10.9,7.2,11.8,6.3,11.8,5.2C11.8,4.1,10.9,3.2,9.8,3.2M5.2,12.2C4.1,12.2,3.2,13.1,3.2,14.2C3.2,15.3,4.1,16.2,5.2,16.2C6.3,16.2,7.2,15.3,7.2,14.2C7.2,13.1,6.3,12.2,5.2,12.2M5.2,7.8C4.1,7.8,3.2,8.7,3.2,9.8C3.2,10.9,4.1,11.8,5.2,11.8C6.3,11.8,7.2,10.9,7.2,9.8C7.2,8.7,6.3,7.8,5.2,7.8M18.8,12.2C17.7,12.2,16.8,13.1,16.8,14.2C16.8,15.3,17.7,16.2,18.8,16.2C19.9,16.2,20.8,15.3,20.8,14.2C20.8,13.1,19.9,12.2,18.8,12.2"></path>
              </svg>
              App Store
            </motion.button>
            <motion.button 
              className="bg-gray-800 hover:bg-gray-700 text-white py-2 px-4 rounded-lg flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"></path>
              </svg>
              Google Play
            </motion.button>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div 
          className="text-center pt-8 mt-8 border-t border-gray-700 text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p>© {new Date().getFullYear()} BonTroc - Tous droits réservés</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
