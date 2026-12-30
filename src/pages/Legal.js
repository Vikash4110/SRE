import React, { useEffect } from 'react';
import { ScrollProgress, PageHero, Marquee, Reveal, BigCTA } from '../components/ScrollKit';

const Legal = ({ title }) => {
  useEffect(() => { document.title = title + ' | Shree Radhe Engineers'; }, [title]);
  const words = title.split(' ');
  return (
    <div className="overflow-x-clip bg-white text-left">
      <ScrollProgress />
      <PageHero eyebrow="Shree Radhe Engineers" lines={words} sub="Kapurthala, Punjab — railway & industrial components." />
      <Marquee />
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="container-custom max-w-3xl">
          <Reveal className="rounded-[2rem] bg-secondary-50 p-8 ring-1 ring-gray-100 sm:p-12">
            <p className="leading-relaxed text-gray-700">Shree Radhe Engineers, Kapurthala, Punjab. Enquiry details shared through this website, email or WhatsApp are used only to respond to your enquiry and prepare quotations.</p>
            <p className="mt-4 leading-relaxed text-gray-700">For any question, contact <a className="font-semibold text-primary-600" href="mailto:er.shreeradhe@gmail.com">er.shreeradhe@gmail.com</a> or <a className="font-semibold text-primary-600" href="tel:+918847518402">+91 88475-18402</a>. Product availability, pricing and delivery are confirmed in our written quotation.</p>
          </Reveal>
        </div>
      </section>
      <BigCTA />
    </div>
  );
};
export default Legal;
