import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Shield, Award, Users, Zap, Train, Factory, Settings } from 'lucide-react';
import { useMousePosition } from '../utils/mouseTracking';

const Hero = () => {
  const mousePos = useMousePosition({ normalize: true, smoothing: 0.1 });
  
  const stats = [
    { icon: Shield, value: '15+', label: 'Years Experience' },
    { icon: Award, value: '200+', label: 'Projects Completed' },
    { icon: Users, value: '10+', label: 'Expert Team' },
    { icon: Zap, value: '98%', label: 'Client Satisfaction' }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 pb-16 sm:pb-20 lg:pb-24">
      {/* Vande Bharat Train Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/vande_bharat_hd.jpg)',
            backgroundPosition: 'center center',
            backgroundSize: 'cover'
          }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary-900/85 via-secondary-800/80 to-secondary-900/85" />
        {/* Additional subtle overlay for better contrast */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Interactive 2D Background Elements */}
      <div className="absolute inset-0 z-5 opacity-20 md:opacity-10">
        {/* Mouse-following Floating Orbs */}
        <motion.div
          animate={{
            x: [0, 100 + mousePos.x * 50, 0],
            y: [0, -50 + mousePos.y * 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-20 h-20 bg-primary-500/10 rounded-full blur-xl"
        />
        
        <motion.div
          animate={{
            x: [0, -80 + mousePos.x * 40, 0],
            y: [0, 60 + mousePos.y * 25, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-40 right-20 w-32 h-32 bg-primary-400/5 rounded-full blur-2xl"
        />

        {/* Interactive Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-8">
          <motion.div 
            className="absolute inset-0" 
            style={{
              backgroundImage: `
                linear-gradient(rgba(74, 85, 104, 0.15) 1px, transparent 1px),
                linear-gradient(90deg, rgba(74, 85, 104, 0.15) 1px, transparent 1px),
                linear-gradient(45deg, rgba(255, 140, 0, 0.05) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px, 40px 40px, 80px 80px',
              transform: `translate(${mousePos.x * 10}px, ${mousePos.y * 10}px)`
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 container-narrow text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-content"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 bg-primary-500/20 backdrop-blur-sm border border-primary-400/30 rounded-full text-primary-200 text-xs sm:text-sm font-medium mt-20 sm:mt-24 lg:mt-28 mb-6 sm:mb-8"
          >
            <Factory className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
            <span className="hidden xs:inline">Industrial Solutions Redefined</span>
            <span className="xs:hidden">Industrial Solutions</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-display-xl mb-6 sm:mb-8"
          >
            <span className="block">Premium</span>
            <span className="block text-gradient bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 bg-clip-text text-transparent">
              Industrial
            </span>
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-gray-300 font-light mt-2">
              Components
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-body-xl text-gray-300 mb-6 sm:mb-8 max-w-4xl mx-auto px-4 sm:px-0"
          >
            Leading supplier of premium industrial components to <span className="text-primary-400 font-semibold">Indian Railways</span> and top <span className="text-primary-400 font-semibold">OEMs</span>. 
            From cable sealing solutions to pressure transmitters, we deliver excellence in every project.
          </motion.p>

          {/* Industrial Focus Icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 mb-8 sm:mb-12 px-4 sm:px-0"
          >
            <motion.div
              whileHover={{ scale: 1.1, y: -2 }}
              className="flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
            >
              <Train className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-gray-300 font-medium">Railways</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1, y: -2 }}
              className="flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
            >
              <Factory className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-gray-300 font-medium">OEMs</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1, y: -2 }}
              className="flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
            >
              <Settings className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-gray-300 font-medium">Components</span>
            </motion.div>
          </motion.div>

          {/* Interactive CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.0 }}
            className="flex flex-col xs:flex-row gap-4 sm:gap-6 justify-center mb-12 sm:mb-16 px-4 sm:px-0"
          >
            <motion.button
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 20px 40px rgba(255, 107, 53, 0.3)",
                y: -2
              }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary-lg inline-flex items-center justify-center group relative overflow-hidden min-w-[200px]"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-500"
                whileHover={{ 
                  scale: 1.1
                }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 flex items-center">
                Explore Industrial Solutions
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
            
            <motion.button
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                y: -2
              }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary-lg text-white border-white hover:bg-white hover:text-gray-900 inline-flex items-center justify-center group transition-all duration-300 min-w-[200px]"
            >
              <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              View Capabilities
            </motion.button>
          </motion.div>

          {/* Interactive Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="grid grid-2-4 grid-responsive max-w-4xl mx-auto px-4 sm:px-0"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.4 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  y: -5
                }}
                className="text-center group cursor-pointer p-2"
              >
                <motion.div 
                  className="w-12 h-12 sm:w-16 sm:h-16 bg-primary-500/20 backdrop-blur-sm border border-primary-400/30 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:bg-primary-500/30 transition-all duration-300"
                  whileHover={{ 
                    rotate: 5,
                    scale: 1.1,
                    boxShadow: "0 10px 30px rgba(255, 107, 53, 0.3)"
                  }}
                >
                  <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary-400 group-hover:scale-110 transition-transform" />
                </motion.div>
                <motion.div 
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2"
                  whileHover={{ 
                    scale: 1.1,
                    textShadow: "0 0 20px rgba(255, 255, 255, 0.5)"
                  }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-xs sm:text-sm text-gray-400 font-medium group-hover:text-gray-300 transition-colors">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center cursor-pointer hover:border-white/50 transition-colors"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/60 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
