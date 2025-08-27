import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import PopularAnnouncements from '../components/home/PopularAnnouncements';
import Features from '../components/home/Features';
import Testimonials from '../components/home/Testimonials';

const HomePage: React.FC = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <motion.div 
      className="min-h-screen flex flex-col"
      initial="hidden"
      animate="visible"
      variants={fadeInVariants}
    >
      <Header />
      
      <main className="flex-grow pt-16">
        <Hero />
        <Categories />
        <PopularAnnouncements />
        <Features />
        <Testimonials />
        
        {/* Download App Section */}
        <section className="py-16 bg-[#E60023]">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <motion.div 
                className="md:w-1/2 text-white mb-10 md:mb-0"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Téléchargez Notre Application Mobile</h2>
                <p className="text-white/90 text-lg mb-8 max-w-lg">
                  Emportez BonTroc partout avec vous ! Notre application mobile vous permet de déposer 
                  des annonces, de discuter avec les vendeurs et d'être notifié des nouvelles offres en temps réel.
                </p>
                <div className="flex flex-wrap gap-4">
                  <motion.button 
                    className="bg-black/20 hover:bg-black/30 backdrop-blur-sm text-white py-3 px-6 rounded-lg flex items-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-8 h-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.6,13.4C17.6,14.5,18.5,15.4,19.6,15.4C20.7,15.4,21.6,14.5,21.6,13.4C21.6,12.3,20.7,11.4,19.6,11.4C18.5,11.4,17.6,12.3,17.6,13.4M16.8,9C16.8,10.1,17.7,11,18.8,11C19.9,11,20.8,10.1,20.8,9C20.8,7.9,19.9,7,18.8,7C17.7,7,16.8,7.9,16.8,9M13.4,16.8C12.3,16.8,11.4,17.7,11.4,18.8C11.4,19.9,12.3,20.8,13.4,20.8C14.5,20.8,15.4,19.9,15.4,18.8C15.4,17.7,14.5,16.8,13.4,16.8M14.2,3.2C13.1,3.2,12.2,4.1,12.2,5.2C12.2,6.3,13.1,7.2,14.2,7.2C15.3,7.2,16.2,6.3,16.2,5.2C16.2,4.1,15.3,3.2,14.2,3.2M9,16.8C7.9,16.8,7,17.7,7,18.8C7,19.9,7.9,20.8,9,20.8C10.1,20.8,11,19.9,11,18.8C11,17.7,10.1,16.8,9,16.8M9.8,3.2C8.7,3.2,7.8,4.1,7.8,5.2C7.8,6.3,8.7,7.2,9.8,7.2C10.9,7.2,11.8,6.3,11.8,5.2C11.8,4.1,10.9,3.2,9.8,3.2M5.2,12.2C4.1,12.2,3.2,13.1,3.2,14.2C3.2,15.3,4.1,16.2,5.2,16.2C6.3,16.2,7.2,15.3,7.2,14.2C7.2,13.1,6.3,12.2,5.2,12.2M5.2,7.8C4.1,7.8,3.2,8.7,3.2,9.8C3.2,10.9,4.1,11.8,5.2,11.8C6.3,11.8,7.2,10.9,7.2,9.8C7.2,8.7,6.3,7.8,5.2,7.8M18.8,12.2C17.7,12.2,16.8,13.1,16.8,14.2C16.8,15.3,17.7,16.2,18.8,16.2C19.9,16.2,20.8,15.3,20.8,14.2C20.8,13.1,19.9,12.2,18.8,12.2"></path>
                    </svg>
                    <div className="text-left">
                      <div className="text-xs">Télécharger sur</div>
                      <div className="font-semibold text-lg">App Store</div>
                    </div>
                  </motion.button>
                  <motion.button 
                    className="bg-black/20 hover:bg-black/30 backdrop-blur-sm text-white py-3 px-6 rounded-lg flex items-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-8 h-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"></path>
                    </svg>
                    <div className="text-left">
                      <div className="text-xs">Télécharger sur</div>
                      <div className="font-semibold text-lg">Google Play</div>
                    </div>
                  </motion.button>
                </div>
              </motion.div>
              
              <motion.div 
                className="md:w-1/2 flex justify-center"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="relative w-[280px] h-[560px]">
                  <div className="absolute inset-0 border-8 border-black rounded-[40px] bg-black overflow-hidden shadow-2xl z-20">
                    {/* Phone Frame */}
                    <div className="absolute top-0 left-0 right-0 h-[32px] bg-black z-30 flex justify-center">
                      <div className="w-[100px] h-[24px] bg-black rounded-b-xl"></div>
                    </div>
                    
                    {/* App Screenshot */}
                    <div className="absolute inset-0 mt-[32px]">
                      <img 
                        src="https://images.pexels.com/photos/1447254/pexels-photo-1447254.png" 
                        alt="BonTroc Mobile App" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  
                  {/* Decorative phone */}
                  <div className="absolute top-[60px] -left-[40px] border-8 border-black rounded-[40px] w-[280px] h-[560px] bg-black transform -rotate-[12deg] opacity-30 z-10"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Call to Action Section */}
        <motion.section 
          className="py-16 bg-white"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Rejoignez la Communauté BonTroc</h2>
            <p className="text-gray-600 mb-8 max-w-3xl mx-auto text-lg">
              Vendez ce dont vous n'avez plus besoin, trouvez des trésors à petits prix, 
              et participez à l'économie circulaire. C'est simple, rapide et gratuit !
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.button 
                className="bg-[#E60023] hover:bg-[#D00020] text-white py-3 px-8 rounded-md font-bold transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Créer un compte
              </motion.button>
              <motion.button 
                className="border-2 border-[#E60023] text-[#E60023] hover:bg-[#E60023] hover:text-white py-3 px-8 rounded-md font-bold transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Déposer une annonce
              </motion.button>
            </div>
          </div>
        </motion.section>
      </main>
      
      <Footer />
    </motion.div>
  );
};

export default HomePage;
