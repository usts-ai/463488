import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    name: "Sophie Martin",
    location: "Paris",
    avatar: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=200",
    content: "BonTroc a complètement changé ma façon d'acheter et de vendre des objets d'occasion. J'ai vendu mon ancien canapé en moins de 24 heures ! L'interface est intuitive et la communication avec les acheteurs est très simple.",
    rating: 5,
    role: "Vendeuse régulière"
  },
  {
    id: 2,
    name: "Thomas Dubois",
    location: "Lyon",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200",
    content: "En tant que collectionneur de vinyles, j'ai trouvé des pièces rares que je cherchais depuis des années. La communauté est respectueuse et les transactions toujours sécurisées. Je recommande vivement !",
    rating: 5,
    role: "Collectionneur"
  },
  {
    id: 3,
    name: "Emma Legrand",
    location: "Bordeaux",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200",
    content: "J'ai pu meubler mon premier appartement à petit prix grâce à BonTroc. La fonction de géolocalisation m'a permis de trouver des meubles à proximité et d'économiser sur les frais de livraison.",
    rating: 4,
    role: "Étudiante"
  },
  {
    id: 4,
    name: "Julien Moreau",
    location: "Marseille",
    avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200",
    content: "Après avoir essayé plusieurs plateformes similaires, je reste fidèle à BonTroc pour sa simplicité d'utilisation et la qualité des annonces. Le système de messagerie intégrée est vraiment pratique !",
    rating: 5,
    role: "Utilisateur depuis 3 ans"
  },
];

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setActiveIndex(index);
  };

  // Variants for animations
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  // Track the slide direction
  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection: number) => {
    const newPage = activeIndex + newDirection;
    const adjustedPage = ((newPage % testimonials.length) + testimonials.length) % testimonials.length;
    setPage([page + newDirection, newDirection]);
    setActiveIndex(adjustedPage);
  };

  return (
    <section className="py-16 bg-[#E60023]/5 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-[#E60023]/10"
          animate={{
            y: [0, 20, 0],
            x: [0, -20, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
        <motion.div 
          className="absolute -bottom-60 -left-60 w-120 h-120 rounded-full bg-[#E60023]/5"
          animate={{
            y: [0, -30, 0],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <FaQuoteLeft className="text-[#E60023]/30 text-6xl mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Ce Que Disent Nos Utilisateurs</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez les expériences de notre communauté d'acheteurs et de vendeurs
            qui ont trouvé sur BonTroc bien plus qu'une simple plateforme d'annonces.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Testimonial Carousel */}
          <div className="relative h-[400px] md:h-[300px]">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div 
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.5 }
                }}
                className="absolute w-full"
              >
                <div className="bg-white p-8 rounded-xl shadow-xl flex flex-col md:flex-row">
                  <div className="md:w-1/3 flex flex-col items-center mb-6 md:mb-0">
                    <img 
                      src={testimonials[activeIndex].avatar} 
                      alt={testimonials[activeIndex].name}
                      className="w-24 h-24 rounded-full object-cover shadow-md border-2 border-white"
                    />
                    <h3 className="font-bold text-xl mt-4 mb-1">{testimonials[activeIndex].name}</h3>
                    <p className="text-gray-600 text-sm">{testimonials[activeIndex].location}</p>
                    <p className="text-[#E60023] text-sm mt-1 font-medium">{testimonials[activeIndex].role}</p>
                    <div className="flex items-center mt-3">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i}
                          className={`${i < testimonials[activeIndex].rating ? 'text-yellow-400' : 'text-gray-300'} w-5 h-5`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="md:w-2/3 md:pl-8 flex items-center">
                    <p className="text-gray-700 italic text-lg leading-relaxed">
                      "{testimonials[activeIndex].content}"
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between absolute top-1/2 left-0 right-0 transform -translate-y-1/2 px-4">
            <motion.button
              onClick={() => paginate(-1)}
              className="bg-white w-10 h-10 rounded-full shadow-md flex items-center justify-center focus:outline-none"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6 text-[#E60023]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            <motion.button
              onClick={() => paginate(1)}
              className="bg-white w-10 h-10 rounded-full shadow-md flex items-center justify-center focus:outline-none"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6 text-[#E60023]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 mx-1 rounded-full ${
                  index === activeIndex ? 'bg-[#E60023]' : 'bg-gray-300'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
