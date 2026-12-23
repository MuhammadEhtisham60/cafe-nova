'use client';

import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/data/siteConfig';
import styles from './ContactClient.module.css';

export default function ContactClient() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const whatsAppMsg = `Hello Café Nova, my name is ${form.name || 'a guest'}. ${form.message || 'I would like to connect with your team.'}`;

  return (
    <div>
      <section className="page-hero-band">
        <div className={`container ${styles.heroInner}`}>
          <span className="eyebrow eyebrow--cream eyebrow--center">
            Get In Touch
          </span>
          <h1 className={styles.heroTitle}>
            Contact <em>Café Nova.</em>
          </h1>
          <p className={styles.heroSubtitle}>
            Reach out for dining inquiries, private gatherings, or hospitality
            questions. All contact details are centrally configurable.
          </p>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className={styles.grid}>
            {/* Contact Details */}
            <div className={styles.infoCol}>
              <span className="eyebrow">Visit Us</span>
              <h2 className="section-heading">
                We’d Love to <em>Hear From You</em>
              </h2>

              <ul className={styles.detailsList}>
                <li>
                  <MapPin size={18} strokeWidth={1.5} className={styles.icon} />
                  <div>
                    <strong>Address</strong>
                    <span>{siteConfig.contact.address}</span>
                    <a
                      href={siteConfig.contact.mapsExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.inlineLink}
                    >
                      Get Directions <ExternalLink size={12} />
                    </a>
                  </div>
                </li>
                <li>
                  <Phone size={18} strokeWidth={1.5} className={styles.icon} />
                  <div>
                    <strong>Phone</strong>
                    <a href={siteConfig.contact.phoneHref}>
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li>
                  <Mail size={18} strokeWidth={1.5} className={styles.icon} />
                  <div>
                    <strong>Email</strong>
                    <a href={`mailto:${siteConfig.contact.email}`}>
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
                <li>
                  <Clock size={18} strokeWidth={1.5} className={styles.icon} />
                  <div>
                    <strong>Opening Hours</strong>
                    {siteConfig.contact.openingHours.map((slot) => (
                      <span key={slot.days}>
                        {slot.days}: {slot.hours}
                      </span>
                    ))}
                    <small className={styles.note}>{siteConfig.contact.hoursNote}</small>
                  </div>
                </li>
              </ul>

              <div className={styles.socialRow}>
                {siteConfig.contact.socials.map((s) => (
                  <a key={s.label} href={s.href} className={styles.socialLink}>
                    {s.label}
                  </a>
                ))}
              </div>

              <a
                href={buildWhatsAppUrl('Hello Café Nova, I have a question regarding dining.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <MessageCircle size={15} strokeWidth={1.6} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Contact Form */}
            <div className={styles.formCard}>
              <span className="eyebrow">Direct Message</span>
              <h3 className={styles.formTitle}>Send an Inquiry</h3>

              {submitted ? (
                <div className={styles.successBox} role="status">
                  <CheckCircle2 size={26} strokeWidth={1.5} className={styles.successIcon} />
                  <h4>Message Prepared</h4>
                  <p>
                    Thank you, <strong>{form.name}</strong>. Because this site has no
                    backend email relay connected yet, you can forward your message
                    instantly via WhatsApp below or reset the form.
                  </p>
                  <div className={styles.successActions}>
                    <a
                      href={buildWhatsAppUrl(whatsAppMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      <MessageCircle size={15} />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      className="btn btn--outline-dark"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', email: '', phone: '', message: '' });
                      }}
                    >
                      New Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form} noValidate>
                  <div className={styles.field}>
                    <label htmlFor="ct-name">Full Name *</label>
                    <input
                      id="ct-name"
                      type="text"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <span className={styles.error}>
                        <AlertCircle size={12} /> {errors.name}
                      </span>
                    )}
                  </div>

                  <div className={styles.row2}>
                    <div className={styles.field}>
                      <label htmlFor="ct-email">Email Address *</label>
                      <input
                        id="ct-email"
                        type="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <span className={styles.error}>
                          <AlertCircle size={12} /> {errors.email}
                        </span>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="ct-phone">Phone (Optional)</label>
                      <input
                        id="ct-phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange('phone')}
                        placeholder="+92 3XX XXXXXXX"
                      />
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="ct-message">Message *</label>
                    <textarea
                      id="ct-message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange('message')}
                      placeholder="How may we assist you?"
                    />
                    {errors.message && (
                      <span className={styles.error}>
                        <AlertCircle size={12} /> {errors.message}
                      </span>
                    )}
                  </div>

                  <button type="submit" className="btn btn--primary">
                    <Send size={14} strokeWidth={1.6} />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className={styles.mapSection}>
            <div className={styles.mapHeader}>
              <span className="eyebrow">Location Map</span>
              <span className={styles.mapNote}>
                Replace embed URL in src/data/siteConfig.js with Café Nova’s exact pin.
              </span>
            </div>
            <div className={styles.mapWrap}>
              <iframe
                src={siteConfig.contact.mapsEmbedUrl}
                title="Café Nova Location Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
