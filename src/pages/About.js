import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Target, Eye, Award, Users, CheckCircle, Zap, Shield, Globe, Train, Gauge, MapPin, PackageCheck, Wrench, Headset, ArrowRight } from 'lucide-react';
import { ScrollProgress, PageHero, Marquee, Reveal, ScrollWords, Counter, BigCTA, SectionHead } from '../components/ScrollKit';

const values = [
  { icon: Shield, title: 'Reliability', description: 'We deliver consistent, dependable solutions that our clients can trust for their critical operations.' },
  { icon: Award, title: 'Excellence', description: 'We strive for the highest standards in everything we do, from product quality to customer service.' },
  { icon: Users, title: 'Partnership', description: 'We build long-term relationships based on mutual trust, respect, and shared success.' },
  { icon: Zap, title: 'Innovation', description: 'We embrace new technologies and innovative approaches to solve complex industrial challenges.' },
];

const brands = [
  { name: 'Roxtec', line: 'Cable sealing & cutaway systems', logo: '/images/products/roxtec/logo-roxtec-color.png' },
  { name: 'Danfoss', line: 'Pressure switches, transmitters, filter driers, TXV', logo: '/images/products/danfoss/Danfoss-Logo.svg' },
  { name: 'Beck', line: 'Differential pressure switches', logo: '/images/products/beck/beck_logo.webp' },
  { name: 'Daspass', line: 'M-type & industrial heating elements', logo: '/images/products/daspass/daspass_logo.avif' },
  { name: 'Biyar Rubbers', line: 'Anti-vibration mounting pads', logo: null },
  { name: 'Microcoils', line: 'Railway & industrial coils', logo: null },
];

const stats = [
  { value: 15, label: 'Years Experience', icon: Award },
  { value: 50, label: 'Projects Completed', icon: CheckCircle },
  { value: 50, label: 'Happy Clients', icon: Users },
  { value: 100, label: 'Solutions Delivered', icon: Zap },
];

const journey = [
  { icon: PackageCheck, step: '01', title: 'Supply', text: 'Genuine Roxtec, Danfoss, Beck, Daspass and Biyar material against railway purchase orders and OEM requirements, dispatched PAN-India from Kapurthala, Punjab.', bg: 'bg-secondary-900' },
  { icon: Wrench, step: '02', title: 'Installation', text: 'Cable sealing installation and commissioning support for coaches, signalling and electrical installations — prototype to bulk supply.', bg: 'bg-secondary-800' },
  { icon: Headset, step: '03', title: 'Technical Support', text: 'Selection help, equivalent-model guidance and after-supply support from a team that works only in railway and industrial components.', bg: 'bg-primary-600' },
];

const certifications = [
  { name: 'GST Registered', description: 'GST No: 03IHAPD3469R1ZY' },
  { name: 'Technical Expertise', description: 'Electrical & Electronics' },
  { name: 'Quality Service', description: 'Reliable Solutions' },
  { name: 'Local Presence', description: 'Punjab Based Company' },
];

const About = () => {
  useEffect(() => { document.title = 'About Us | Shree Radhe Engineers, Kapurthala'; }, []);
  return (
    <div className="overflow-x-clip bg-white text-left">
      <ScrollProgress />
      <PageHero eyebrow="About · Shree Radhe Engineers"
        lines={['Railway supply,', 'done', 'properly.']}
        sub="For over 15 years, Shree Radhe Engineers has supplied premium industrial components to Indian Railways production units, workshops, zonal railways, Metro and OEMs — from Kapurthala, Punjab, across India.">
        <div className="flex flex-wrap gap-3">
          <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:bg-primary-600">Explore Products <ArrowRight className="h-5 w-5" /></Link>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/20">Contact Us</Link>
        </div>
      </PageHero>
      <Marquee />

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
        <div className="container-custom">
          <Reveal><p className="mb-6 font-display text-sm font-bold uppercase tracking-[0.25em] text-primary-600">Who we are</p></Reveal>
          <ScrollWords text="A Kapurthala-based railway supplier and authorised Roxtec channel partner — genuine OEM material, complete ready-to-fit sets, and support that stays after dispatch."
            className="max-w-5xl font-display text-3xl font-bold leading-snug text-secondary-950 sm:text-5xl sm:leading-tight" />
        </div>
      </section>

      {/* Mission / Vision sticky stack */}
      <section className="bg-secondary-50 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="container-custom">
          <SectionHead eyebrow="Direction" title="Mission. Vision." sub="Scroll through what drives the firm." />
          <div className="space-y-6">
            <div className="sticky" style={{ top: '88px' }}>
              <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.65 }}
                className="rounded-3xl bg-secondary-900 p-8 text-white shadow-2xl sm:p-12">
                <Target className="h-10 w-10 text-primary-300" />
                <h3 className="mt-5 font-display text-3xl font-extrabold sm:text-4xl">Our Mission</h3>
                <p className="mt-3 max-w-3xl leading-relaxed text-gray-200">To provide world-class electrical and electronics solutions that enhance the efficiency, safety, and reliability of electrical systems — with exceptional value through our expertise in electrical engineering and deep understanding of electronics requirements.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {['Deliver premium quality electrical and electronics solutions', 'Maintain the highest safety and reliability standards', 'Provide exceptional customer service and support', 'Foster long-term partnerships with clients'].map((item) => (
                    <p key={item} className="flex items-start gap-2 text-sm text-gray-200"><CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary-400" />{item}</p>
                  ))}
                </div>
              </motion.div>
            </div>
            <div className="sticky" style={{ top: '106px' }}>
              <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.65 }}
                className="rounded-3xl bg-primary-600 p-8 text-white shadow-2xl sm:p-12">
                <Eye className="h-10 w-10 text-primary-100" />
                <h3 className="mt-5 font-display text-3xl font-extrabold sm:text-4xl">Our Vision</h3>
                <p className="mt-3 max-w-3xl leading-relaxed text-primary-50">To be the most trusted and preferred partner for electrical and electronics solutions in Punjab and across India, recognized for our expertise, reliability, and commitment to excellence — contributing to the modernization of electrical infrastructure.</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {['Electrical Systems', 'Electronics Solutions', 'Installation Services', 'Technical Support'].map((area) => (
                    <span key={area} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold"><Globe className="h-4 w-4" />{area}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="container-custom">
          <SectionHead eyebrow="Brands we deal in" title="Genuine OEM lines" sub="Authorised channel partner for Roxtec sealing solutions, with Danfoss, Beck, Daspass, Biyar Rubbers and Microcoils supplied as genuine make." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((b, i) => (
              <motion.div key={b.name} initial={{ opacity: 0, y: 44, rotate: i % 2 ? 1.2 : -1.2 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.65, delay: i * 0.08 }} whileHover={{ y: -8 }}
                className="rounded-3xl bg-white p-7 shadow-lg ring-1 ring-gray-100">
                <div className="flex h-16 items-center">
                  {b.logo ? <img src={b.logo} alt={`${b.name} logo`} className="max-h-12 w-auto object-contain" loading="lazy" />
                    : <span className="font-display text-2xl font-extrabold text-secondary-950">{b.name}</span>}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-gray-900">{b.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{b.line}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Counters */}
      <section className="relative overflow-hidden bg-secondary-950 px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: 'url(/Vande-Bharat-Train.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="container-custom relative">
          <Reveal className="mb-14 text-center">
            <h2 className="font-display text-4xl font-extrabold sm:text-5xl">Our <span className="text-primary-400">Impact</span></h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-300">Numbers that speak to our commitment to excellence and reliability.</p>
          </Reveal>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1} className="text-center">
                <s.icon className="mx-auto h-8 w-8 text-primary-400" />
                <div className="mt-3 font-display text-5xl font-extrabold sm:text-6xl"><Counter value={s.value} /></div>
                <p className="mt-2 text-sm font-medium text-gray-300">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we work stack */}
      <section className="bg-secondary-50 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="container-custom">
          <SectionHead eyebrow="What we do" title="Supply. Install. Support." sub="One vendor from tender to commissioning." />
          <div className="space-y-6">
            {journey.map((s, i) => (
              <div key={s.title} className="sticky" style={{ top: `${88 + i * 18}px` }}>
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.65 }}
                  className={`${s.bg} overflow-hidden rounded-3xl p-8 text-white shadow-2xl sm:p-12`}>
                  <div className="flex flex-wrap items-start justify-between gap-6">
                    <div className="max-w-2xl">
                      <s.icon className="h-10 w-10 text-primary-300" />
                      <h3 className="mt-5 font-display text-3xl font-extrabold sm:text-4xl">{s.title}</h3>
                      <p className="mt-3 leading-relaxed text-gray-200">{s.text}</p>
                    </div>
                    <span className="font-display text-6xl font-extrabold text-white/15 sm:text-7xl">{s.step}</span>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values + certifications */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="container-custom">
          <SectionHead eyebrow="Our values" title="How we work" sub="The principles that guide our decisions and shape our culture." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 44 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: i * 0.1 }} whileHover={{ y: -8 }} className="rounded-3xl bg-secondary-50 p-7 ring-1 ring-gray-100">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary-950 text-primary-400"><v.icon className="h-6 w-6" /></span>
                <h3 className="mt-5 font-display text-lg font-bold text-gray-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{v.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.08} className="rounded-3xl bg-white p-7 text-center shadow-lg ring-1 ring-gray-100">
                <Award className="mx-auto h-9 w-9 text-primary-500" />
                <h3 className="mt-4 font-display font-bold text-gray-900">{c.name}</h3>
                <p className="mt-1 text-sm text-gray-600">{c.description}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 flex flex-wrap gap-3">
            {[{ icon: Train, t: 'Production units, workshops & zonal railways' }, { icon: Gauge, t: 'Complete sets, not loose parts' }, { icon: MapPin, t: 'Kapurthala base, PAN-India supply' }].map((x) => (
              <span key={x.t} className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-700 ring-1 ring-primary-100"><x.icon className="h-4 w-4" />{x.t}</span>
            ))}
          </Reveal>
        </div>
      </section>

      <BigCTA title="Work with a railway-first supplier" />
    </div>
  );
};

export default About;
