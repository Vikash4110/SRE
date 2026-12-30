import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Shield, Gauge, Zap, Thermometer, CheckCircle, ArrowRight, Filter, Search, Train } from 'lucide-react';
import { ScrollProgress, PageHero, Marquee, Reveal, Counter, BigCTA } from '../components/ScrollKit';

const Products = () => {
  useEffect(() => { document.title = 'Roxtec, Danfoss, Beck & Daspass Products | Shree Radhe Engineers'; }, []);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Products', icon: Shield },
    { id: 'roxtec', name: 'Cable Sealing', icon: Shield },
    { id: 'danfoss', name: 'Pressure Systems', icon: Gauge },
    { id: 'beck', name: 'Differential Switches', icon: Zap },
    { id: 'daspass', name: 'Heater Elements', icon: Thermometer },
    { id: 'railway', name: 'Railway Components', icon: Train }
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
      image: '/images/products/roxtec-rg-transit.jpg',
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
      image: '/images/products/roxtec-rm-module.jpg',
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
      image: '/images/products/danfoss-mbs-transmitter.jpg',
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
      image: '/images/products/danfoss-rt-switch.jpg',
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
      image: '/images/products/beck-930-switch.jpg',
      rating: 4.8,
      price: 'Contact for Quote'
    },

    // Danfoss Products
    {
      id: 6,
      category: 'danfoss',
      brand: 'Danfoss',
      name: 'Thermostatic Expansion Valve',
      model: 'TU/TC Series - 068U2075',
      description: 'High-performance thermostatic expansion valve for R22/R407C refrigerants with external equalization and adjustable superheat setting.',
      features: [
        'Temperature range: -40°C to +10°C',
        'Orifice capacity: 16 kW (4.5 TR)',
        'External pressure equalization',
        'Adjustable superheat setting'
      ],
      applications: [
        'Commercial refrigeration',
        'Air conditioning systems',
        'Heat pump applications',
        'Industrial cooling'
      ],
      tags: ['OEM Certified', 'High Capacity', 'Adjustable'],
      image: '/images/products/danfoss-068u2075-txv.jpg',
      rating: 4.9,
      price: 'Contact for Quote'
    },
    {
      id: 7,
      category: 'danfoss',
      brand: 'Danfoss',
      name: 'Hermetic Filter Drier',
      model: 'DCL Series - 023Z503291',
      description: 'Premium hermetic filter drier with 16 cu.in. capacity, copper construction for reliable moisture and contaminant removal.',
      features: [
        '16 cu.in. filter capacity',
        'Copper construction',
        'Hermetic sealing',
        'High filtration efficiency'
      ],
      applications: [
        'Refrigeration systems',
        'Air conditioning units',
        'Heat pump installations',
        'Commercial cooling'
      ],
      tags: ['OEM Certified', 'High Capacity', 'Copper Built'],
      image: '/images/products/danfoss-dcl-filter.jpg',
      rating: 4.8,
      price: 'Contact for Quote'
    },

    // Daspass Products
    {
      id: 8,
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
      image: '/images/products/industrial-heater.jpg',
      rating: 4.7,
      price: 'Contact for Quote'
    },
    {
      id: 9,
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
      image: '/images/products/railway-heater.jpg',
      rating: 4.9,
      price: 'Contact for Quote'
    }    ,
    { id: 10, category: 'danfoss', brand: 'Danfoss', name: 'KP79 Over-Heat Protector', model: 'KP79', description: 'Over-heat protection thermostat for railway RMPU and air-conditioning compressors.', features: ['Compressor over-heat protection','Railway RMPU application','Genuine Danfoss make'], applications: ['RMPU AC coaches','Compressor protection'], tags: ['Danfoss','Railway'], image: '/images/products/danfoss-kp79.jpg', rating: 0, price: 'Contact for Quote' },
    { id: 11, category: 'danfoss', brand: 'Danfoss', name: 'HP / LP Pressure Cutout Switches', model: 'KP1 / KP5 / ACB Series', description: 'High and low pressure cutout switches for LHB and RMPU air-conditioning systems.', features: ['HP and LP variants','LHB coach application','Adjustable settings'], applications: ['LHB coaches','RMPU AC'], tags: ['Danfoss','Railway'], image: '/images/products/danfoss-kp1-switch.jpg', rating: 0, price: 'Contact for Quote' },
    { id: 12, category: 'danfoss', brand: 'Danfoss', name: 'Eliminator Filter Drier', model: '164S', description: 'Eliminator hermetic filter drier for railway air-conditioning and refrigeration circuits.', features: ['Moisture and acid removal','Hermetic construction','Railway AC application'], applications: ['RMPU AC','Refrigeration'], tags: ['Danfoss','Filter Drier'], image: '/images/products/danfoss-164s-eliminator.webp', rating: 0, price: 'Contact for Quote' },
    { id: 13, category: 'roxtec', brand: 'Roxtec', name: 'Cutaway Sealing System', model: 'EPDM Cutaway Sealing', description: 'Modular EPDM cutaway sealing for railway coach cable entries, supply and installation.', features: ['EPDM modules','Supply and installation','Coach cable sealing'], applications: ['LHB coaches','ICF / RCF coaches'], tags: ['Roxtec','Installation'], image: '/images/products/roxtec-cutaway.jpg', rating: 0, price: 'Contact for Quote' },
    { id: 14, category: 'roxtec', brand: 'Roxtec', name: 'Modular CTS Kit', model: 'CTS / SSK Kit', description: 'Modular cable transit sealing kits for signalling, telecom and electrical installations.', features: ['Modular EPDM sealing','Multi-diameter cables','Fire, water and gas tight'], applications: ['Signalling rooms','Electrical panels','Substations'], tags: ['Roxtec','Cable Transit'], image: '/images/products/roxtec-cts-kit.jpg', rating: 0, price: 'Contact for Quote' },
    { id: 15, category: 'railway', brand: 'SRE', name: 'DPS Heater Sets', model: 'Differential Pressure Switch Set', description: 'Complete DPS heater sets with switch, wire, Harting pins, SS tube and clamps for railway coaches.', features: ['Complete ready-to-fit set','SS tube and Harting pins included','Supplied to zonal railways'], applications: ['LHB coaches','RMPU AC'], tags: ['Railway','Complete Set'], image: '/images/products/dps-heater-set.jpg', rating: 0, price: 'Contact for Quote' },
    { id: 16, category: 'railway', brand: 'Biyar Rubbers', name: 'Anti-Vibration Mounting Pads', model: 'AVM Pads', description: 'Anti-vibration mounting pads for railway equipment and coach installations.', features: ['Vibration isolation','Railway specification supply','Bulk quantities'], applications: ['Coach equipment','DG sets','Compressors'], tags: ['Railway','AVM'], image: '/images/products/avm-pad.jpg', rating: 0, price: 'Contact for Quote' },
    { id: 17, category: 'daspass', brand: 'Daspass', name: 'M-Type Heaters', model: 'M-Type', description: 'M-type heater elements for railway air-conditioning and industrial heating.', features: ['Railway AC application','Uniform heating','Bulk supply'], applications: ['RMPU AC','Industrial heating'], tags: ['Daspass','Railway'], image: '/images/products/m-type-heater.jpg', rating: 0, price: 'Contact for Quote' },
    { id: 18, category: 'railway', brand: 'Standard', name: 'Copper Sockets', model: 'Railway Spares', description: 'Standard copper sockets and allied railway electrical spares against specification and drawing.', features: ['Standard product','Against drawing / specification','PAN-India supply'], applications: ['Workshops','Production units'], tags: ['Railway Spares'], image: '/images/products/copper-socket.jpg', rating: 0, price: 'Contact for Quote' },
    { id: 19, category: 'railway', brand: 'Microcoils', name: 'Coils', model: 'Railway / Industrial Coils', description: 'Solenoid and industrial coils for railway and electrical applications against specification and drawing.', features: ['Against drawing / specification','Railway application','PAN-India supply'], applications: ['Workshops','Production units','Control panels'], tags: ['Railway Spares','Coils'], image: '/images/products/coil.jpg', rating: 0, price: 'Contact for Quote' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const reduce = useReducedMotion();
  const stats = [
    { value: 8, suffix: '+', label: 'OEM Partners' },
    { value: 19, suffix: '', label: 'Product Lines' },
    { value: 100, suffix: '%', label: 'Certified' },
    { value: 15, suffix: '+', label: 'Years Experience' },
  ];

  return (
    <div className="overflow-x-clip bg-white text-left">
      <ScrollProgress />
      <PageHero eyebrow="Products & Services"
        lines={['Scroll', 'the', 'range.']}
        sub="19 product lines from world-class OEM partners — Roxtec cable sealing, Danfoss pressure control, Beck switches, Daspass heaters and railway components.">
        <div className="grid max-w-2xl grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl font-extrabold text-primary-400 sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-xs font-medium text-gray-300 sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </PageHero>
      <Marquee />

      {/* Sticky filter bar */}
      <section className="sticky top-16 z-40 border-b border-gray-100 bg-white/90 backdrop-blur">
        <div className="container-custom flex flex-col items-center justify-between gap-4 py-4 lg:flex-row">
          <div className="relative w-full shrink-0 sm:w-72">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search products, brands, models..." value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-full border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-primary-400 focus:bg-white focus:ring-4 focus:ring-primary-100 sm:text-base" />
          </div>
          <div className="flex flex-wrap justify-center gap-2 lg:justify-end">
            {categories.map((category) => (
              <motion.button key={category.id} whileHover={reduce ? undefined : { scale: 1.05 }} whileTap={reduce ? undefined : { scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 rounded-full px-3.5 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  selectedCategory === category.id ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                <category.icon className="h-4 w-4" />
                <span>{category.name}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white via-orange-50/60 to-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="container-custom">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-primary-600">Catalogue</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-gray-900 sm:text-4xl">
                {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'}
              </h2>
            </div>
            <p className="text-sm text-gray-500">Tap Get Quote — product name pre-fills in the form.</p>
          </Reveal>

          <AnimatePresence mode="popLayout">
            <motion.div key={selectedCategory + searchTerm} layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product, i) => (
                <motion.article key={product.id} layout
                  initial={reduce ? false : { opacity: 0, y: 44 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={reduce ? undefined : { y: -8 }}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-100 transition-shadow hover:shadow-2xl">
                  <div className="relative h-52 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                    <img src={product.image} alt={`${product.brand} ${product.name}`} loading="lazy"
                      className="h-full w-full object-contain p-4 transition duration-700 group-hover:scale-110" />
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      {product.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-gray-800 shadow-sm">{tag}</span>
                      ))}
                    </div>
                    <span className="absolute bottom-3 right-3 rounded-full bg-secondary-950/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-white">{product.model}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="w-fit rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-700 ring-1 ring-primary-100">{product.brand}</span>
                    <h3 className="mt-3 font-display text-xl font-bold leading-snug text-gray-900 transition group-hover:text-primary-600">{product.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{product.description}</p>
                    <div className="mt-4 space-y-1.5">
                      {product.features.slice(0, 3).map((feature) => (
                        <p key={feature} className="flex items-start gap-2 text-xs text-gray-600">
                          <CheckCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-500" />{feature}
                        </p>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {product.applications.slice(0, 3).map((app) => (
                        <span key={app} className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-[11px] font-medium text-gray-600">{app}</span>
                      ))}
                    </div>
                    <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-5 [margin-top:auto]">
                      <div className="pt-1">
                        <span className="block text-[11px] uppercase tracking-wider text-gray-400">Price</span>
                        <span className="text-sm font-bold text-gray-900">{product.price}</span>
                      </div>
                      <Link to={`/quote?product=${encodeURIComponent(product.brand + ' ' + product.name + ' (' + product.model + ')')}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary-500/25 transition hover:bg-primary-600">
                        Get Quote <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProducts.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center">
              <Filter className="mx-auto mb-4 h-14 w-14 text-gray-300" />
              <h3 className="font-display text-xl font-bold text-gray-900">No products found</h3>
              <p className="mt-2 text-gray-600">Try adjusting your search or filter criteria.</p>
              <button onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
                className="mt-6 rounded-full bg-secondary-950 px-6 py-3 font-semibold text-white">Show all 19 products</button>
            </motion.div>
          )}
        </div>
      </section>

      <BigCTA title="Need a custom solution?" text="Our technical experts can help you find the right industrial solution for your specification — send the requirement and we will quote." />
    </div>
  );
};

export default Products;
