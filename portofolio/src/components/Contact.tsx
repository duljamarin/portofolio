import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { contact, emailHref } from '../data/contact';
import CopyEmailButton from './CopyEmailButton';
import { SplitReveal } from './fx/SplitReveal';

const Contact: React.FC = () => (
  <section id="contact" className="gold-band">
    <div className="wrap section">
      <SplitReveal className="contact-heading" text={`${contact.heading} ${contact.headingAccent}`} />
      <p className="lede">{contact.statement}</p>
      <div className="btn-row">
        <a href={emailHref} target="_blank" rel="noopener noreferrer" className="btn btn-ink">{contact.ctaLabel}</a>
        <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline-ink">
          <FaWhatsapp aria-hidden="true" />
          {contact.whatsapp.label}
        </a>
        <CopyEmailButton className="btn btn-outline-ink" />
      </div>
    </div>
  </section>
);

export default Contact;
