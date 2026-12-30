import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Send, User, Briefcase, ArrowRight, CheckCircle, Phone, Mail, FileText, MessageCircle, Clock, MapPin } from 'lucide-react';
import { ScrollProgress, PageHero, Marquee, Reveal, BigCTA, WHATSAPP } from '../components/ScrollKit';

const inputCls = 'w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-primary-400 focus:bg-white focus:ring-4 focus:ring-primary-100 sm:text-base';
const labelCls = 'mb-2 block text-sm font-semibold text-gray-700';

const Field = ({ label, children }) => (
  <div><label className={labelCls}>{label}</label>{children}</div>
);

const Quote = () => {
  const [searchParams] = useSearchParams();
  const requestedProduct = searchParams.get('product') || '';
  useEffect(() => { document.title = 'Request a Quote | Shree Radhe Engineers'; }, []);
  const reduce = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', inquiryType: 'quote', productCategory: '',
    product: requestedProduct, quantity: '', deliveryLocation: '', message: '', projectDetails: '', timeline: '', budget: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = ['Quotation request - Shree Radhe Engineers', 'Name: ' + formData.name, 'Company: ' + formData.company,
      'Phone: ' + formData.phone, 'Email: ' + formData.email, 'Product: ' + (formData.product || formData.productCategory),
      'Quantity: ' + formData.quantity, 'Delivery location: ' + formData.deliveryLocation, 'Requirement: ' + formData.message];
    window.open('https://wa.me/918847518402?text=' + encodeURIComponent(lines.join('\n')), '_blank');
  };

  const steps = [
    { icon: FileText, title: 'Tell us the requirement', text: 'Product or model, quantity and delivery location — tender or PO reference if you have one.' },
    { icon: MessageCircle, title: 'We confirm & quote', text: 'Transparent, competitive pricing with a clear breakdown. No hidden fees.' },
    { icon: CheckCircle, title: 'Dispatch PAN-India', text: 'Genuine OEM material dispatched from Kapurthala against your purchase order.' },
  ];

  return (
    <div className="overflow-x-clip bg-white text-left">
      <ScrollProgress />
      <PageHero eyebrow="Request a Quote"
        lines={['Get a', 'quotation,', 'fast.']}
        sub={requestedProduct ? `Quoting for: ${requestedProduct}. Add quantity and delivery location — submit opens WhatsApp with everything pre-filled.` : 'Fill the form and submit — it opens WhatsApp with your requirement pre-filled. Our team responds within 24 hours on business days.'}>
        <div className="flex flex-wrap gap-3">
          <a href="tel:+918847518402" className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:bg-primary-600"><Phone className="h-5 w-5" /> Call for Urgent Quotes</a>
          <a href="mailto:er.shreeradhe@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/20"><Mail className="h-5 w-5" /> Email Us</a>
        </div>
      </PageHero>
      <Marquee items={['Roxtec', 'Danfoss', 'Beck', 'Daspass', 'Biyar Rubbers', 'Quotation', 'PAN-India Supply', 'Kapurthala']} />

      <section className="bg-gradient-to-b from-white via-orange-50/60 to-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="container-custom grid items-start gap-10 lg:grid-cols-[380px_1fr] lg:gap-14">
          {/* Sticky info panel */}
          <div className="lg:sticky lg:top-24">
            <Reveal>
              <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-primary-600">How it works</p>
              <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight text-gray-900">Three steps to a quote</h2>
            </Reveal>
            <div className="mt-8 space-y-4">
              {steps.map((s, i) => (
                <motion.div key={s.title} initial={reduce ? false : { opacity: 0, x: -36 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="flex gap-4 rounded-3xl bg-white p-6 shadow-lg ring-1 ring-gray-100">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary-950 text-primary-400"><s.icon className="h-6 w-6" /></span>
                  <div>
                    <h3 className="font-display font-bold text-gray-900">{i + 1}. {s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{s.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <Reveal delay={0.15} className="mt-4 rounded-3xl bg-secondary-950 p-6 text-white shadow-xl">
              <p className="flex items-center gap-2 text-sm text-gray-300"><Clock className="h-4 w-4 text-primary-400" /> Mon–Fri 9 AM–6 PM · Sat 9 AM–2 PM</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-gray-300"><MapPin className="h-4 w-4 text-primary-400" /> Kapurthala, Punjab — 144601</p>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary-500 px-6 py-3 font-semibold text-white transition hover:bg-primary-600">
                <MessageCircle className="h-5 w-5" /> WhatsApp: +91 88475-18402
              </a>
              <p className="mt-3 text-sm text-gray-400">er.shreeradhe@gmail.com</p>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal>
            <form onSubmit={handleSubmit} className="rounded-[2rem] bg-white p-6 shadow-2xl ring-1 ring-gray-100 sm:p-10">
              {requestedProduct && (
                <p className="mb-6 rounded-2xl bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-700 ring-1 ring-primary-100">
                  Product pre-filled: {requestedProduct}
                </p>
              )}
              <h3 className="flex items-center gap-2 font-display text-xl font-bold text-gray-900"><User className="h-5 w-5 text-primary-500" /> Personal Information</h3>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Full Name *"><input type="text" id="name" name="name" required value={formData.name} onChange={handleInputChange} className={inputCls} placeholder="Enter your full name" /></Field>
                <Field label="Email Address *"><input type="email" id="email" name="email" required value={formData.email} onChange={handleInputChange} className={inputCls} placeholder="Enter your email address" /></Field>
                <Field label="Phone Number *"><input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleInputChange} className={inputCls} placeholder="Enter your phone number" /></Field>
                <Field label="Company Name"><input type="text" id="company" name="company" value={formData.company} onChange={handleInputChange} className={inputCls} placeholder="Enter your company name" /></Field>
              </div>

              <h3 className="mt-10 flex items-center gap-2 font-display text-xl font-bold text-gray-900"><Briefcase className="h-5 w-5 text-primary-500" /> Requirement</h3>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Inquiry Type *">
                  <select id="inquiryType" name="inquiryType" required value={formData.inquiryType} onChange={handleInputChange} className={inputCls}>
                    <option value="quote">Request Quote</option>
                    <option value="technical">Technical Support</option>
                    <option value="general">General Inquiry</option>
                    <option value="partnership">Partnership</option>
                  </select>
                </Field>
                <Field label="Product Category *">
                  <select id="productCategory" name="productCategory" required value={formData.productCategory} onChange={handleInputChange} className={inputCls}>
                    <option value="">Select a category</option>
                    <option value="roxtec">Cable Sealing (Roxtec)</option>
                    <option value="danfoss">Pressure Systems (Danfoss)</option>
                    <option value="beck">Differential Switches (Beck)</option>
                    <option value="daspass">Heater Elements (Daspass)</option>
                    <option value="railway">Railway Components</option>
                    <option value="custom">Custom Solution</option>
                    <option value="multiple">Multiple Categories</option>
                  </select>
                </Field>
                <Field label="Product / Model"><input id="product" name="product" value={formData.product} onChange={handleInputChange} placeholder="e.g. Danfoss KP79" className={inputCls} /></Field>
                <Field label="Quantity"><input id="quantity" name="quantity" value={formData.quantity} onChange={handleInputChange} placeholder="e.g. 100 Nos" className={inputCls} /></Field>
                <Field label="Delivery Location"><input id="deliveryLocation" name="deliveryLocation" value={formData.deliveryLocation} onChange={handleInputChange} placeholder="City / Depot" className={inputCls} /></Field>
                <Field label="Project Timeline">
                  <select id="timeline" name="timeline" value={formData.timeline} onChange={handleInputChange} className={inputCls}>
                    <option value="">Select timeline</option>
                    <option value="urgent">Urgent (Within 1 week)</option>
                    <option value="1-2weeks">1-2 weeks</option>
                    <option value="1month">Within 1 month</option>
                    <option value="3months">Within 3 months</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </Field>
                <Field label="Budget Range">
                  <select id="budget" name="budget" value={formData.budget} onChange={handleInputChange} className={inputCls}>
                    <option value="">Select budget range</option>
                    <option value="under-50k">Under ₹50,000</option>
                    <option value="50k-1l">₹50,000 - ₹1,00,000</option>
                    <option value="1l-5l">₹1,00,000 - ₹5,00,000</option>
                    <option value="5l-10l">₹5,00,000 - ₹10,00,000</option>
                    <option value="above-10l">Above ₹10,00,000</option>
                    <option value="discuss">Prefer to discuss</option>
                  </select>
                </Field>
              </div>

              <div className="mt-6 space-y-5">
                <Field label="Project Details *">
                  <textarea id="projectDetails" name="projectDetails" required rows={4} value={formData.projectDetails} onChange={handleInputChange}
                    className={`${inputCls} resize-y`} placeholder="Please describe your project requirements, specifications, quantities, and any specific needs..." />
                </Field>
                <Field label="Additional Message">
                  <textarea id="message" name="message" rows={3} value={formData.message} onChange={handleInputChange}
                    className={`${inputCls} resize-y`} placeholder="Any additional information or questions..." />
                </Field>
              </div>

              <motion.button type="submit" whileHover={reduce ? undefined : { scale: 1.03 }} whileTap={reduce ? undefined : { scale: 0.97 }}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-500 px-8 py-4 font-semibold text-white shadow-xl shadow-primary-500/30 transition hover:bg-primary-600 sm:w-auto">
                <Send className="h-5 w-5" /> Submit Quote Request <ArrowRight className="h-5 w-5" />
              </motion.button>
              <p className="mt-4 text-sm text-gray-500">Submit opens WhatsApp with your requirement pre-filled. We respond within 24 hours during business days.</p>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="container-custom">
          <Reveal className="mb-12 max-w-2xl">
            <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-primary-600">Why our quotes</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-gray-900 sm:text-5xl">Transparent. Competitive. Quick.</h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: CheckCircle, title: 'Accurate Pricing', description: 'Detailed quotes based on exact specifications and current market rates.' },
              { icon: FileText, title: 'Transparent Breakdown', description: 'Clear itemization of costs with no hidden fees or surprise charges.' },
              { icon: Phone, title: 'Expert Consultation', description: 'Technical guidance to help you choose the right solutions for your needs.' },
              { icon: MessageCircle, title: 'Quick Response', description: 'Professional quotes delivered within 24 hours of your request.' },
            ].map((f, i) => (
              <motion.div key={f.title} initial={reduce ? false : { opacity: 0, y: 44 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.65, delay: i * 0.1 }} whileHover={reduce ? undefined : { y: -8 }}
                className="rounded-3xl bg-secondary-50 p-7 ring-1 ring-gray-100">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary-950 text-primary-400"><f.icon className="h-6 w-6" /></span>
                <h3 className="mt-5 font-display text-lg font-bold text-gray-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BigCTA title="Need immediate assistance?" text="For urgent quote requests or technical consultations, contact our team directly." />
    </div>
  );
};

export default Quote;
