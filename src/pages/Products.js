import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Gauge, 
  Zap, 
  Thermometer,
  CheckCircle,
  Star,
  ArrowRight,
  Filter,
  Search,
  ExternalLink,
  Award,
  Train
} from 'lucide-react';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Products', icon: Shield },
    { id: 'roxtec', name: 'Cable Sealing', icon: Shield },
    { id: 'danfoss', name: 'Pressure Systems', icon: Gauge },
    { id: 'beck', name: 'Differential Switches', icon: Zap },
    { id: 'daspass', name: 'Heater Elements', icon: Thermometer }
  ];

  const products = [
    // Roxtec Products
    {
      id: 1,
      category: 'roxtec',
      brand: 'Roxtec',
      name: 'Cable Transit Systems',
      model: 'RG Series',
      description: 'Premium cable and pipe sealing solutions for critical infrastructure applications.',
      features: [
        'Fire-resistant sealing',
        'Water and gas tight',
        'Easy installation',
        'Maintenance-free operation'
      ],
      applications: [
        'Railway stations',
        'Power plants',
        'Industrial facilities',
        'Marine applications'
      ],
      tags: ['OEM Certified', 'Used in Indian Railways', 'Fire Rated'],
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop&crop=center',
      rating: 4.9,
      price: 'Contact for Quote'
    },
    {
      id: 2,
      category: 'roxtec',
      brand: 'Roxtec',
      name: 'Multidiameter Seals',
      model: 'RM Series',
      description: 'Flexible sealing solutions for multiple cable diameters in single transit.',
      features: [
        'Multiple cable sizes',
        'Expandable design',
        'Chemical resistance',
        'Long service life'
      ],
      applications: [
        'Control rooms',
        'Electrical panels',
        'Junction boxes',
        'Cable management'
      ],
      tags: ['OEM Certified', 'Versatile', 'Chemical Resistant'],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center',
      rating: 4.8,
      price: 'Contact for Quote'
    },

    // Danfoss Products
    {
      id: 3,
      category: 'danfoss',
      brand: 'Danfoss',
      name: 'Pressure Transmitters',
      model: 'MBS Series',
      description: 'High-precision pressure measurement for industrial and railway applications.',
      features: [
        'High accuracy ±0.25%',
        'Wide pressure range',
        'Digital display',
        'Multiple output signals'
      ],
      applications: [
        'Hydraulic systems',
        'Pneumatic systems',
        'Process monitoring',
        'Safety systems'
      ],
      tags: ['OEM Certified', 'High Precision', 'Railway Approved'],
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=300&fit=crop&crop=center',
      rating: 4.9,
      price: 'Contact for Quote'
    },
    {
      id: 4,
      category: 'danfoss',
      brand: 'Danfoss',
      name: 'Pressure Switches',
      model: 'RT Series',
      description: 'Reliable pressure switches for critical control applications.',
      features: [
        'Adjustable set points',
        'Robust construction',
        'Wide temperature range',
        'Long operational life'
      ],
      applications: [
        'Compressor control',
        'Pump protection',
        'System monitoring',
        'Safety interlocks'
      ],
      tags: ['OEM Certified', 'Reliable', 'Industrial Grade'],
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop&crop=center',
      rating: 4.7,
      price: 'Contact for Quote'
    },

    // Beck Products
    {
      id: 5,
      category: 'beck',
      brand: 'Beck',
      name: 'Differential Pressure Switches',
      model: '930 Series',
      description: 'Precision differential pressure monitoring for critical applications.',
      features: [
        'High sensitivity',
        'Adjustable differential',
        'Compact design',
        'Easy calibration'
      ],
      applications: [
        'Filter monitoring',
        'Flow detection',
        'Level measurement',
        'System protection'
      ],
      tags: ['OEM Certified', 'High Sensitivity', 'Compact'],
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=300&fit=crop&crop=center',
      rating: 4.8,
      price: 'Contact for Quote'
    },
    {
      id: 6,
      category: 'beck',
      brand: 'Beck',
      name: 'Flow Switches',
      model: '985 Series',
      description: 'Reliable flow monitoring switches for liquid and gas applications.',
      features: [
        'No moving parts',
        'Self-cleaning design',
        'Wide flow range',
        'Maintenance-free'
      ],
      applications: [
        'Cooling systems',
        'Lubrication monitoring',
        'Process control',
        'Safety systems'
      ],
      tags: ['OEM Certified', 'Maintenance-Free', 'Versatile'],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center',
      rating: 4.6,
      price: 'Contact for Quote'
    },

    // Daspass Products
    {
      id: 7,
      category: 'daspass',
      brand: 'Daspass',
      name: 'Industrial Heater Elements',
      model: 'IH Series',
      description: 'High-performance heating elements for industrial applications.',
      features: [
        'High watt density',
        'Uniform heat distribution',
        'Corrosion resistant',
        'Custom configurations'
      ],
      applications: [
        'Process heating',
        'Equipment warming',
        'Freeze protection',
        'Temperature control'
      ],
      tags: ['OEM Certified', 'Energy Efficient', 'Custom Available'],
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop&crop=center',
      rating: 4.7,
      price: 'Contact for Quote'
    },
    {
      id: 8,
      category: 'daspass',
      brand: 'Daspass',
      name: 'Railway Heater Systems',
      model: 'RH Series',
      description: 'Specialized heating solutions for railway infrastructure.',
      features: [
        'Weather resistant',
        'Low maintenance',
        'Energy efficient',
        'Railway certified'
      ],
      applications: [
        'Point heating',
        'Signal warming',
        'Platform heating',
        'Equipment protection'
      ],
      tags: ['OEM Certified', 'Railway Certified', 'Weather Resistant'],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center',
      rating: 4.9,
      price: 'Contact for Quote'
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding-lg bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 text-white">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-content"
          >
            <h1 className="text-display-xl mb-6 sm:mb-8">
              Products & <span className="text-gradient">Services</span>
            </h1>
            <p className="text-body-xl text-gray-300 leading-relaxed mb-8 sm:mb-12 px-4 sm:px-0">
              Discover our comprehensive range of premium industrial solutions from world-class OEM partners.
            </p>
            
            {/* Stats */}
            <div className="grid grid-2-4 grid-responsive max-w-2xl mx-auto">
              {[
                { number: '4', label: 'OEM Partners' },
                { number: '50+', label: 'Product Lines' },
                { number: '100%', label: 'Certified' },
                { number: '25+', label: 'Years Experience' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className="text-center p-2"
                >
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-primary-400 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="section-padding-sm bg-white border-b">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm sm:text-base"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-end">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 rounded-lg font-medium transition-all duration-300 text-xs sm:text-sm ${
                    selectedCategory === category.id
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <category.icon className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden xs:inline">{category.name}</span>
                  <span className="xs:hidden">{category.name.split(' ')[0]}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + searchTerm}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-1-2-3 grid-responsive"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  variants={cardVariants}
                  layout
                  className="card overflow-hidden group"
                >
                  {/* Product Image */}
                  <div className="relative h-40 sm:h-48 bg-gray-200 overflow-hidden">
                    <img
                      src={product.image}
                      alt={`${product.brand} ${product.name}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        // Fallback to gradient background if image fails to load
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center" style={{display: 'none'}}>
                      <span className="text-lg sm:text-2xl font-bold text-white">{product.brand}</span>
                    </div>
                    
                    {/* Tags Overlay */}
                    <div className="absolute top-2 sm:top-4 left-2 sm:left-4 space-y-1 sm:space-y-2">
                      {product.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="inline-block px-2 py-1 bg-white/90 text-xs font-medium text-gray-800 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Rating */}
                    <div className="absolute top-2 sm:top-4 right-2 sm:right-4 flex items-center space-x-1 bg-white/90 px-2 py-1 rounded-full">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span className="text-xs font-medium text-gray-800">{product.rating}</span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4 sm:p-6">
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <span className="text-xs sm:text-sm font-medium text-primary-600">{product.brand}</span>
                      <span className="text-xs text-gray-500">{product.model}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-display font-semibold text-gray-900 mb-2 sm:mb-3 group-hover:text-primary-600 transition-colors">
                      {product.name}
                    </h3>

                    <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Key Features */}
                    <div className="mb-3 sm:mb-4">
                      <h4 className="text-xs sm:text-sm font-semibold text-gray-900 mb-2">Key Features:</h4>
                      <div className="space-y-1">
                        {product.features.slice(0, 3).map((feature, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
                            <span className="text-xs text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Applications */}
                    <div className="mb-4 sm:mb-6">
                      <h4 className="text-xs sm:text-sm font-semibold text-gray-900 mb-2">Applications:</h4>
                      <div className="flex flex-wrap gap-1">
                        {product.applications.slice(0, 3).map((app, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-xs text-gray-600 rounded-full"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price and CTA */}
                    <div className="flex items-center justify-between pt-3 sm:pt-4 border-t">
                      <div>
                        <span className="text-xs sm:text-sm text-gray-500">Price:</span>
                        <div className="font-semibold text-gray-900 text-sm sm:text-base">{product.price}</div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-3 sm:px-4 py-2 bg-primary-500 text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-primary-600 transition-colors flex items-center space-x-1"
                        >
                          <span>Details</span>
                          <ArrowRight className="w-3 h-3" />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 sm:py-16"
            >
              <Filter className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">No products found</h3>
              <p className="text-sm sm:text-base text-gray-600">Try adjusting your search or filter criteria.</p>
            </motion.div>
          )}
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
            <Award className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 opacity-80" />
            <h2 className="text-display-md mb-4 sm:mb-6">
              Need Custom Solutions?
            </h2>
            <p className="text-body-lg text-primary-100 mb-6 sm:mb-8 leading-relaxed px-4 sm:px-0">
              Our technical experts can help you find the perfect industrial solution for your specific requirements. 
              Contact us for personalized recommendations and competitive pricing.
            </p>
            <div className="flex flex-col xs:flex-row gap-4 justify-center px-4 sm:px-0">
              <Link to="/quote">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-6 sm:py-4 sm:px-8 rounded-lg transition-all duration-300 inline-flex items-center justify-center group min-w-[160px]"
                >
                  Request Quote
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-6 sm:py-4 sm:px-8 rounded-lg transition-all duration-300 inline-flex items-center justify-center min-w-[160px]"
              >
                <ExternalLink className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                Technical Support
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Products;
