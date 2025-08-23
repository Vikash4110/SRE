import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { useMousePosition } from '../utils/mouseTracking';
import { 
  Shield, 
  Award, 
  Users, 
  ArrowRight, 
  CheckCircle,
  Train,
  Settings,
  Globe,
  Factory,
  Star,
  Zap,
  Gauge,
  Activity,
  Thermometer
} from 'lucide-react';

const Home = memo(() => {
  const mousePos = useMousePosition({ normalize: true, smoothing: 0.15 });
  const features = [
    {
      icon: Train,
      title: 'Trusted by Indian Railways',
      description: 'Official supplier for over 100+ railway stations across India with 25+ years of proven reliability.',
      color: 'bg-blue-600'
    },
    {
      icon: Star,
      title: 'OEM Certified Partners',
      description: 'Authorized partnerships with global leaders like Roxtec, Danfoss, Beck, and Daspass.',
      color: 'bg-green-600'
    },
    {
      icon: Shield,
      title: 'Premium Industrial Components',
      description: 'Leading supplier of high-quality industrial components with expertise in cable sealing and pressure transmitters.',
      color: 'bg-purple-600'
    },
    {
      icon: Award,
      title: 'Excellence in Every Project',
      description: 'Delivering superior quality solutions with 25+ years of experience and 98% client satisfaction rate.',
      color: 'bg-primary-500'
    }
  ];

  const oemPartners = [
    {
      name: 'Roxtec',
      specialty: 'Cable Sealing Solutions',
      description: 'Premium cable and pipe sealing systems for critical infrastructure.',
      logo: '/images/products/roxtec/logo-roxtec-color.png',
      tags: ['OEM Certified', 'Railway Approved'],
      color: 'bg-blue-600'
    },
    {
      name: 'Danfoss',
      specialty: 'Pressure Transmitters & Switches',
      description: 'High-precision pressure measurement and control solutions.',
      logo: '/images/products/danfoss/Danfoss-Logo.svg',
      tags: ['OEM Certified', 'Industrial Grade'],
      color: 'bg-red-600'
    },
    {
      name: 'Beck',
      specialty: 'Differential Pressure Switches',
      description: 'Reliable differential pressure monitoring for critical applications.',
      logo: '/images/products/beck/beck_logo.webp',
      tags: ['OEM Certified', 'High Precision'],
      color: 'bg-green-600'
    },
    {
      name: 'Daspass',
      specialty: 'Heater Elements',
      description: 'Advanced heating solutions for industrial and railway applications.',
      logo: '/images/products/daspass/daspass_logo.avif',
      tags: ['OEM Certified', 'Energy Efficient'],
      color: 'bg-orange-600'
    }
  ];

  const partners = [
    {
      name: 'Electrical Systems',
      specialty: 'Power Distribution & Control',
      description: 'Complete electrical system design, installation and maintenance services.',
      image: '/api/placeholder/200/100',
      tags: ['Professional Service', 'Quality Assured']
    },
    {
      name: 'Electronics Solutions',
      specialty: 'Electronic Components & Systems',
      description: 'Advanced electronic solutions for various applications and industries.',
      image: '/api/placeholder/200/100',
      tags: ['Technical Expertise', 'Reliable']
    },
    {
      name: 'Installation Services',
      specialty: 'Professional Installation',
      description: 'Expert installation and commissioning services for electrical systems.',
      image: '/api/placeholder/200/100',
      tags: ['Certified Team', 'Quality Work']
    },
    {
      name: 'Technical Support',
      specialty: 'Maintenance & Support',
      description: 'Comprehensive technical support and maintenance services.',
      image: '/api/placeholder/200/100',
      tags: ['Expert Support', '24/7 Available']
    }
  ];

  const stats = [
    { number: '15+', label: 'Years Experience', icon: Award },
    { number: '50+', label: 'Projects Completed', icon: CheckCircle },
    { number: '50+', label: 'Happy Clients', icon: Users },
    { number: '100+', label: 'Solutions Delivered', icon: Settings }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 lg:mb-20"
          >
            <h2 className="text-display-lg text-gray-900 mb-4 sm:mb-6">
              Why Choose <span className="text-gradient">US</span>?
            </h2>
            <p className="text-body-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
              Trusted by Indian Railways and leading OEMs, we deliver premium industrial components 
              with unmatched quality and reliability for over 25 years.
            </p>
          </motion.div>

          <div className="grid grid-1-2-4 grid-responsive">
            {features.map((feature, index) => {
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card p-6 sm:p-8 text-center group transition-all duration-300 hover:shadow-2xl"
                  whileHover={{ 
                    y: -10,
                    scale: 1.02
                  }}
                >
                  <motion.div 
                    className={`w-12 h-12 sm:w-16 sm:h-16 ${feature.color} rounded-xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300`}
                    whileHover={{ 
                      scale: 1.2,
                      rotateZ: 15,
                      boxShadow: "0 15px 35px rgba(0,0,0,0.2)"
                    }}
                  >
                    <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </motion.div>
                  <h3 className="text-lg sm:text-xl font-display font-semibold text-gray-900 mb-3 sm:mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-secondary-900 text-white relative overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 lg:mb-20"
          >
            <h2 className="text-display-lg mb-4 sm:mb-6">
              Our <span className="text-primary-400">Impact</span>
            </h2>
            <p className="text-body-lg text-gray-300 max-w-3xl mx-auto px-4 sm:px-0">
              Numbers that speak to our commitment to excellence and reliability.
            </p>
          </motion.div>

          <div className="grid grid-2-4 grid-responsive">
            {stats.map((stat, index) => {
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center group p-4"
                  whileHover={{ 
                    scale: 1.1
                  }}
                >
                  <motion.div 
                    className="w-12 h-12 sm:w-16 sm:h-16 bg-primary-500 rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300"
                    whileHover={{ 
                      boxShadow: "0 20px 40px rgba(255, 107, 53, 0.4)",
                      y: -5,
                      scale: 1.2,
                      rotateZ: 15
                    }}
                  >
                    <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </motion.div>
                  <motion.div 
                    className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-400 mb-1 sm:mb-2"
                    whileHover={{ 
                      scale: 1.2,
                      textShadow: "0 0 20px rgba(255, 107, 53, 0.6)"
                    }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-sm sm:text-base text-gray-300 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OEM Partners Section */}
      <section className="section-padding bg-secondary-50 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 lg:mb-20"
          >
            <h2 className="text-display-lg text-gray-900 mb-4 sm:mb-6">
              We <span className="text-gradient">Deals In</span>
            </h2>
            <p className="text-body-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
              We partner with world-class manufacturers to bring you the best industrial solutions.
            </p>
          </motion.div>

          <div className="grid grid-1-2-4 grid-responsive">
            {oemPartners.map((partner, index) => {
              return (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card p-6 sm:p-8 text-center group transition-all duration-300 hover:shadow-2xl"
                  whileHover={{ 
                    y: -10,
                    scale: 1.02
                  }}
                >
                  <motion.div 
                    className="w-28 h-28 sm:w-32 sm:h-32 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg border border-gray-100"
                    whileHover={{ 
                      scale: 1.1,
                      boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                    }}
                  >
                    <img 
                      src={partner.logo} 
                      alt={`${partner.name} logo`}
                      className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </motion.div>
                  
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-900 mb-2 sm:mb-3">
                    {partner.name}
                  </h3>
                  
                  <p className="text-primary-600 font-semibold mb-3 sm:mb-4 text-base sm:text-lg">
                    {partner.specialty}
                  </p>
                  
                  <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed">
                    {partner.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 justify-center">
                    {partner.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        className="px-3 py-1 bg-primary-100 text-primary-700 text-xs sm:text-sm font-semibold rounded-full"
                        whileHover={{ 
                          scale: 1.1,
                          backgroundColor: "#ff6b35",
                          color: "#ffffff"
                        }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="section-padding bg-gray-50 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 lg:mb-20"
          >
            <h2 className="text-display-lg text-gray-900 mb-4 sm:mb-6">
              Our <span className="text-gradient">Services</span>
            </h2>
            <p className="text-body-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
              We provide comprehensive electrical and electronics solutions for all your needs.
            </p>
          </motion.div>

          <div className="grid grid-1-2-4 grid-responsive">
            {partners.map((partner, index) => {
              return (
                                 <motion.div
                   key={partner.name}
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.6, delay: index * 0.1 }}
                   viewport={{ once: true }}
                   className="card p-4 sm:p-6 group"
                   whileHover={{ 
                     y: -15,
                     scale: 1.02,
                     boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
                   }}
                 >
                   <motion.div 
                     className="h-16 sm:h-20 bg-gray-100 rounded-lg mb-4 sm:mb-6 flex items-center justify-center group-hover:bg-primary-50 transition-colors duration-300"
                     whileHover={{ 
                       scale: 1.05,
                       boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                     }}
                   >
                     <span className="text-lg sm:text-2xl font-bold text-gray-400 group-hover:text-primary-500 transition-colors">
                       {partner.name}
                     </span>
                   </motion.div>
                  
                                     <h3 className="text-lg sm:text-xl font-display font-semibold text-gray-900 mb-2">
                     {partner.name}
                   </h3>
                  
                  <p className="text-primary-600 font-medium mb-2 sm:mb-3 text-sm sm:text-base">
                    {partner.specialty}
                  </p>
                  
                  <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">
                    {partner.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {partner.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        className="px-2 sm:px-3 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full"
                        whileHover={{ 
                          scale: 1.1,
                          backgroundColor: "#ff6b35",
                          color: "#ffffff"
                        }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-8 sm:mt-12"
          >
            <Link to="/products" className="inline-block">
              <motion.div
                className="btn-primary-lg inline-flex items-center group"
                whileHover={{ 
                  scale: 1.05,
                  y: -5,
                  boxShadow: "0 15px 35px rgba(255, 107, 53, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                View All Products
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500 text-white">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center space-content"
          >
            <Globe className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 opacity-80" />
            <h2 className="text-display-md mb-4 sm:mb-6">
              Ready to Partner with Excellence?
            </h2>
            <p className="text-body-lg text-primary-100 mb-6 sm:mb-8 leading-relaxed px-4 sm:px-0">
              Join hundreds of satisfied clients who trust SHREE RADHE ENGINEERS for their electrical solutions. 
              Let's discuss how we can support your next project.
            </p>
            <div className="flex flex-col xs:flex-row gap-4 justify-center px-4 sm:px-0">
              <Link
                to="/contact"
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-6 sm:py-4 sm:px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center group min-w-[180px]"
              >
                Get in Touch
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-6 sm:py-4 sm:px-8 rounded-lg transition-all duration-300 min-w-[180px] text-center"
              >
                Learn More About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
});

export default Home;
