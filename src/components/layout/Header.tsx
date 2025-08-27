import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaUserCircle, FaBars, FaPlus, FaHeart, FaEnvelope } from 'react-icons/fa';
import { IoClose } from 'react-icons/io5';
import { categories } from '../../data/annonces';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toutes catégories');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-white/90 py-4'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <motion.h1 
              className="text-3xl font-bold text-[#E60023]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              BonTroc
            </motion.h1>
          </motion.div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 mx-4">
            <div className="w-full flex relative">
              <div className="relative flex-grow">
                <input
                  type="text"
                  placeholder="Que recherchez-vous ?"
                  className="w-full pl-4 pr-10 py-2 rounded-l-md border-2 border-r-0 border-[#E60023] focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="absolute right-0 top-0 h-full px-3 text-gray-400 hover:text-[#E60023]">
                  <FaSearch />
                </button>
              </div>

              {/* Category Dropdown */}
              <div className="relative min-w-[160px]">
                <button 
                  className="flex items-center justify-between w-full h-full px-4 py-2 bg-gray-100 border-2 border-[#E60023] rounded-r-md"
                  onClick={toggleDropdown}
                >
                  <span className="truncate">{selectedCategory}</span>
                  <span className="ml-2">▼</span>
                </button>
                
                {isDropdownOpen && (
                  <motion.div 
                    className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {categories.map((category, index) => (
                      <div 
                        key={index} 
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {
                          setSelectedCategory(category);
                          setIsDropdownOpen(false);
                        }}
                      >
                        {category}
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>
              
              <button className="ml-2 px-6 py-2 bg-[#E60023] text-white rounded-md hover:bg-[#D00020] transition-colors">
                <FaSearch className="inline mr-2" /> Rechercher
              </button>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <motion.button 
              className="flex items-center space-x-1 text-[#E60023] hover:text-[#D00020]"
              whileHover={{ scale: 1.05 }}
            >
              <FaPlus />
              <span>Déposer une annonce</span>
            </motion.button>
            
            <motion.div
              className="flex items-center space-x-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <button className="hover:text-[#E60023]">
                <FaHeart size={20} />
              </button>
              
              <button className="hover:text-[#E60023]">
                <FaEnvelope size={20} />
              </button>
              
              <button className="hover:text-[#E60023]">
                <FaUserCircle size={24} />
              </button>
            </motion.div>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMobileMenu} className="text-[#E60023]">
              {isMobileMenuOpen ? <IoClose size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
        
        {/* Mobile Search - Visible only on mobile */}
        <div className="md:hidden mt-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Que recherchez-vous ?"
              className="w-full pl-4 pr-10 py-2 rounded-md border-2 border-[#E60023] focus:outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="absolute right-0 top-0 h-full px-3 text-gray-400 hover:text-[#E60023]">
              <FaSearch />
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            className="md:hidden mt-4 py-4 bg-white border-t"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col space-y-4">
              <button className="flex items-center space-x-2 px-4 py-2 text-[#E60023] hover:bg-gray-100 rounded-md">
                <FaPlus />
                <span>Déposer une annonce</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 rounded-md">
                <FaHeart />
                <span>Mes favoris</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 rounded-md">
                <FaEnvelope />
                <span>Mes messages</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 rounded-md">
                <FaUserCircle />
                <span>Mon compte</span>
              </button>
              
              <div className="px-4 py-2">
                <p className="font-semibold mb-2">Catégories</p>
                <div className="flex flex-wrap">
                  {categories.slice(0, 6).map((category, index) => (
                    <div key={index} className="w-1/2 py-1 hover:text-[#E60023] cursor-pointer">
                      {category}
                    </div>
                  ))}
                  <div className="w-full py-1 text-[#E60023] cursor-pointer">
                    Voir toutes les catégories
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
