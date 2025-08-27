import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaCommentDots, FaMapMarkedAlt, FaMobileAlt } from 'react-icons/fa';

const Features: React.FC = () => {
  const features = [
    {
      icon: <FaShieldAlt size={32} />,
      title: 'Transactions Sécurisées',
      description: 'Système de paiement protégé et profils vérifiés pour des transactions en toute tranquillité.'
    },
    {
      icon: <FaCommentDots size={32} />,
      title: 'Messagerie Intégrée',
      description: 'Communiquez directement avec les vendeurs et acheteurs sans partager vos informations personnelles.'
    },
    {
      icon: <FaMapMarkedAlt size={32} />,
      title: 'Géolocalisation Précise',
      description: 'Trouvez des annonces près de chez vous ou dans la zone de votre choix en quelques clics.'
    },
    {
      icon: <FaMobileAlt size={32} />,
      title: 'Application Mobile',
      description: 'Emportez BonTroc partout avec vous grâce à notre application disponible sur iOS et Android.'
    }
  ];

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
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <motion.div 
          className="absolute top-16 left-16 w-64 h-64 rounded-full bg-pink-100 opacity-40"
          animate={{ 
            x: [0, 20, 0],
            y: [0, -20, 0]
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-16 right-16 w-96 h-96 rounded-full bg-red-100 opacity-50"
          animate={{ 
            x: [0, -30, 0],
            y: [0, 30, 0]
          }}
          transition={{ 
            duration: 18,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Pourquoi Choisir BonTroc ?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Notre plateforme offre des fonctionnalités uniques pour rendre vos achats et ventes 
            plus simples, plus rapides et plus sûrs.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <motion.div 
                className="bg-[#E60023]/10 w-16 h-16 rounded-full flex items-center justify-center text-[#E60023] mb-6 mx-auto"
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(230, 0, 35, 0.2)' }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold mb-3 text-center">{feature.title}</h3>
              <p className="text-gray-600 text-center">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-16 max-w-3xl mx-auto bg-gradient-to-r from-[#E60023] to-[#FF4D4D] rounded-xl overflow-hidden shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="p-8 md:p-10 flex flex-col md:flex-row items-center justify-between">
            <div className="text-white mb-6 md:mb-0">
              <h3 className="text-2xl font-bold mb-2">Prêt à vendre ou acheter ?</h3>
              <p className="opacity-90">Rejoignez des millions d'utilisateurs satisfaits dès aujourd'hui</p>
            </div>
            <motion.button 
              className="bg-white text-[#E60023] py-3 px-8 rounded-md font-bold hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Créer un compte
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
