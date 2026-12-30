import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Globe, MessageCircle, Building, Users, Headphones, ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollProgress, PageHero, Marquee, Reveal, ScrollWords, BigCTA, SectionHead, WHATSAPP } from '../components/ScrollKit';

const contactInfo = [
  { icon: Building, title: 'Head Office', details: ['SHREE RADHE ENGINEERS', 'Dubey niwas near chinnmastika dham mandir', 'narotam vihar (Sant Pura), Kapurthala Punjab - 144601'] },
  { icon: Phone, title: 'Phone Numbers', details: ['Main Office: +91 88475-18402', 'Technical Head: +91 98766-74972', 'GST No: 03IHAPD3469R1ZY'] },
  { icon: Mail, title: 'Email Addresses', details: ['General: er.shreeradhe@gmail.com', 'Technical: er.amarshreeradhe24@gmail.com'] },
  { icon: Clock, title: 'Business Hours', details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 9:00 AM - 2:00 PM', 'Sunday: Closed'] },
];

const departments = [
  { icon: Users, name: 'Sales Department', description: 'Product inquiries, quotations, and order processing', contact: 'er.shreeradhe@gmail.com', phone: '+91 88475-18402', head: 'Sales Team' },
  { icon: Headphones, name: 'Technical Support', description: 'Installation guidance, troubleshooting, and maintenance', contact: 'er.amarshreeradhe24@gmail.com', phone: '+91 98766-74972', head: 'Amar Chand' },
  { icon: Building, name: 'Administration', description: 'General inquiries, partnerships, and business development', contact: 'er.shreeradhe@gmail.com', phone: '+91 88475-18402', head: 'Administration Team' },
];

const faqs = [
  { question: 'What are your delivery timelines?', answer: 'Standard products are typically delivered within 2-3 weeks. Custom solutions may take 4-6 weeks depending on specifications.' },
  { question: 'Do you provide installation services?', answer: 'Yes, we provide complete installation and commissioning services through our certified technical team.' },
  { question: 'What warranty do you offer?', answer: 'All our products come with manufacturer warranty ranging from 1-3 years depending on the product category.' },
  { question: 'Do you serve clients outside India?', answer: 'Currently, we primarily serve the Indian market, but we can discuss international requirements on a case-by-case basis.' },
];

const Contact = () => {
  useEffect(() => { document.title = 'Contact | Shree Radhe Engineers, Kapurthala'; }, []);
  const reduce = useReducedMotion();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="overflow-x-clip bg-white text-left">
      <ScrollProgress />
      <PageHero eyebrow="Contact · Kapurthala, Punjab"
        lines={['Talk to', 'the', 'team.']}
        sub="Get in touch for Roxtec, Danfoss, Beck, Daspass and railway component requirements. Fastest on WhatsApp — or call, email, or visit us in Kapurthala.">
        <div className="flex flex-wrap gap-3">
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:bg-primary-600"><MessageCircle className="h-5 w-5" /> WhatsApp Us</a>
          <a href="tel:+918847518402" className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/20"><Phone className="h-5 w-5" /> +91 88475-18402</a>
          <a href="mailto:er.shreeradhe@gmail.com" className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 font-semibold text-gray-100 underline decoration-primary-400 decoration-2 underline-offset-8 hover:text-white"><Mail className="h-5 w-5" /> er.shreeradhe@gmail.com</a>
        </div>
      </PageHero>
      <Marquee items={['Kapurthala', 'PAN-India Supply', 'Roxtec', 'Danfoss', 'Beck', 'Daspass', 'Indian Railways', 'WhatsApp']} />

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="container-custom">
          <SectionHead eyebrow="Get in touch" title="Multiple ways to reach us" sub="For all your railway and industrial component needs." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((info, i) => (
              <motion.div key={info.title} initial={reduce ? false : { opacity: 0, y: 44, rotate: i % 2 ? 1.2 : -1.2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: i * 0.1 }} whileHover={reduce ? undefined : { y: -8 }}
                className="rounded-3xl bg-secondary-50 p-7 ring-1 ring-gray-100">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary-950 text-primary-400"><info.icon className="h-6 w-6" /></span>
                <h3 className="mt-5 font-display text-lg font-bold text-gray-900">{info.title}</h3>
                <div className="mt-2 space-y-1.5">
                  {info.details.map((d) => <p key={d} className="text-sm leading-relaxed text-gray-600">{d}</p>)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map + office */}
      <section className="bg-secondary-50 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="container-custom">
          <SectionHead eyebrow="Find us" title="Kapurthala head office" sub="Easily accessible by road transport. Located near Chinnmastika Dham Mandir." />
          <div className="grid items-stretch gap-6 lg:grid-cols-2">
            <Reveal className="overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-gray-100">
              <div className="relative h-96">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3406.420237757301!2d75.36907694179143!3d31.37497421200749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a498aa907c721%3A0x8fc33d14fa1e3ec5!2sSHREE%20RADHE%20ENGINEERS!5e0!3m2!1sen!2sin!4v1755847438205!5m2!1sen!2sin"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" title="SHREE RADHE ENGINEERS Location" className="absolute inset-0" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-gray-900">Head Office Location</h3>
                <p className="mt-1 text-gray-600">Dubey Niwas, Near Chinnmastika Dham Mandir, Narotam Vihar (Sant Pura), Kapurthala, Punjab — 144601</p>
                <a href="https://maps.app.goo.gl/MGY5D8fWq7UwekiFA" target="_blank" rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary-500 px-6 py-3 font-semibold text-white transition hover:bg-primary-600">
                  <Globe className="h-4 w-4" /> Get Directions
                </a>
              </div>
            </Reveal>

            <div className="space-y-6">
              {departments.map((dept, i) => (
                <div key={dept.name} className="sticky" style={{ top: `${88 + i * 18}px` }}>
                  <motion.div initial={reduce ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.65 }}
                    className={`${['bg-secondary-900', 'bg-secondary-800', 'bg-primary-600'][i]} rounded-3xl p-8 text-white shadow-2xl`}>
                    <dept.icon className="h-9 w-9 text-primary-300" />
                    <h3 className="mt-4 font-display text-2xl font-extrabold">{dept.name}</h3>
                    <p className="mt-2 text-gray-200">{dept.description}</p>
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                      <a href={`mailto:${dept.contact}`} className="inline-flex items-center gap-2 underline decoration-primary-400 decoration-2 underline-offset-4"><Mail className="h-4 w-4" />{dept.contact}</a>
                      <a href={`tel:${dept.phone.replace(/[^+\d]/g, '')}`} className="inline-flex items-center gap-2 underline decoration-primary-400 decoration-2 underline-offset-4"><Phone className="h-4 w-4" />{dept.phone}</a>
                    </div>
                    <p className="mt-3 text-xs uppercase tracking-wider text-gray-300">Department Head: {dept.head}</p>
                  </motion.div>
                </div>
              ))}
              <Reveal className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-gray-100">
                <p className="flex items-start gap-3 text-sm text-gray-600"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" />
                  Services at Kapurthala office: Sales · Technical Support · Administration. Supplying production units, workshops and zonal railways across India.</p>
                <Link to="/quote" className="mt-4 inline-flex items-center gap-2 font-semibold text-secondary-900 underline decoration-primary-500 decoration-2 underline-offset-8 hover:text-primary-600">
                  Request a Quote <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ accordion */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="container-custom">
          <Reveal className="mb-10">
            <ScrollWords text="Quick answers before you call — delivery, installation, warranty and coverage."
              className="max-w-4xl font-display text-3xl font-bold leading-snug text-secondary-950 sm:text-4xl" />
          </Reveal>
          <div className="mx-auto max-w-4xl space-y-4">
            {faqs.map((faq, i) => {
              const open = openFaq === i;
              return (
                <Reveal key={faq.question} delay={i * 0.06} className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-100">
                  <button onClick={() => setOpenFaq(open ? -1 : i)} aria-expanded={open}
                    className="flex w-full items-center gap-4 p-6 text-left">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-500 text-white"><MessageCircle className="h-5 w-5" /></span>
                    <span className="flex-1 font-display text-lg font-bold text-gray-900">{faq.question}</span>
                    <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}><ChevronDown className="h-5 w-5 text-primary-500" /></motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                        <p className="px-6 pb-6 pl-20 leading-relaxed text-gray-600">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <BigCTA title="Ready to get started?" text="Our team is standing by to help you find the right railway and industrial solutions. Contact us today for expert consultation and competitive pricing." />
    </div>
  );
};

export default Contact;
