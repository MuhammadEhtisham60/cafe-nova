'use client';

import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/data/siteConfig';
import styles from './ReservationsClient.module.css';

const TIME_SLOTS = [
  '12:30 PM',
  '1:30 PM',
  '2:30 PM',
  '4:00 PM',
  '6:00 PM',
  '7:00 PM',
  '8:00 PM',
  '9:00 PM',
  '10:00 PM',
  '11:00 PM',
];

const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8', '9–12', '12+ (Private Inquiry)'];

export default function ReservationsClient() {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    requests: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | 'submitted'

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.date) next.date = 'Please select your preferred date.';
    if (!form.time) next.time = 'Please choose a preferred seating time.';
    return next;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setStatus(null);
      return;
    }
    setErrors({});
    setStatus('submitted');
  };

  const whatsAppMessage = [
    `Hello Café Nova, I would like to request a table reservation:`,
    `Name: ${form.fullName || '—'}`,
    `Phone: ${form.phone || '—'}`,
    `Email: ${form.email || '—'}`,
    `Date: ${form.date || '—'}`,
    `Time: ${form.time || '—'}`,
    `Guests: ${form.guests || '—'}`,
    `Special Requests: ${form.requests || 'None'}`,
  ].join('\n');

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div>
      <section className="page-hero-band">
        <div className={`container ${styles.heroInner}`}>
          <span className="eyebrow eyebrow--cream eyebrow--center">
            Table Reservations
          </span>
          <h1 className={styles.heroTitle}>
            Your Table <em>Awaits.</em>
          </h1>
          <p className={styles.heroSubtitle}>
            Request your preferred date and seating time below. Please note that
            reservations are confirmed only after direct verification by Café Nova’s
            hospitality team.
          </p>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className={styles.layout}>
            {/* Form Column */}
            <div className={styles.formCard}>
              <span className="eyebrow">Reservation Request</span>
              <h2 className={styles.formHeading}>Request a Seating</h2>

              {status === 'submitted' ? (
                <div className={styles.successBox} role="status">
                  <CheckCircle2 size={28} strokeWidth={1.5} className={styles.successIcon} />
                  <h3>Request Prepared — Awaiting Confirmation</h3>
                  <p>
                    Thank you, <strong>{form.fullName}</strong>. Your reservation request
                    for <strong>{form.guests}</strong> guest(s) on{' '}
                    <strong>{form.date}</strong> at <strong>{form.time}</strong> is ready.
                  </p>
                  <p className={styles.verifyNote}>
                    Because this public site does not auto-confirm bookings, please send
                    your request directly via WhatsApp or call our host desk so our team
                    can verify availability and confirm your table.
                  </p>
                  <div className={styles.successActions}>
                    <a
                      href={buildWhatsAppUrl(whatsAppMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      <MessageCircle size={15} strokeWidth={1.6} />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      className="btn btn--outline-dark"
                      onClick={() => setStatus(null)}
                    >
                      Edit Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form} noValidate>
                  <div className={styles.row2}>
                    <div className={styles.field}>
                      <label htmlFor="res-name">Full Name *</label>
                      <input
                        id="res-name"
                        type="text"
                        value={form.fullName}
                        onChange={handleChange('fullName')}
                        placeholder="Your full name"
                        autoComplete="name"
                      />
                      {errors.fullName && (
                        <span className={styles.error}>
                          <AlertCircle size={12} /> {errors.fullName}
                        </span>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="res-phone">Phone Number *</label>
                      <input
                        id="res-phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange('phone')}
                        placeholder="+92 3XX XXXXXXX"
                        autoComplete="tel"
                      />
                      {errors.phone && (
                        <span className={styles.error}>
                          <AlertCircle size={12} /> {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="res-email">Email Address *</label>
                    <input
                      id="res-email"
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                    {errors.email && (
                      <span className={styles.error}>
                        <AlertCircle size={12} /> {errors.email}
                      </span>
                    )}
                  </div>

                  <div className={styles.row3}>
                    <div className={styles.field}>
                      <label htmlFor="res-date">Reservation Date *</label>
                      <input
                        id="res-date"
                        type="date"
                        min={todayStr}
                        value={form.date}
                        onChange={handleChange('date')}
                      />
                      {errors.date && (
                        <span className={styles.error}>
                          <AlertCircle size={12} /> {errors.date}
                        </span>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="res-time">Reservation Time *</label>
                      <select
                        id="res-time"
                        value={form.time}
                        onChange={handleChange('time')}
                      >
                        <option value="">Select time</option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <span className={styles.error}>
                          <AlertCircle size={12} /> {errors.time}
                        </span>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="res-guests">Number of Guests</label>
                      <select
                        id="res-guests"
                        value={form.guests}
                        onChange={handleChange('guests')}
                      >
                        {GUEST_OPTIONS.map((g) => (
                          <option key={g} value={g}>
                            {g} {g === '1' ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="res-requests">Special Requests</label>
                    <textarea
                      id="res-requests"
                      rows={4}
                      value={form.requests}
                      onChange={handleChange('requests')}
                      placeholder="Birthday note, anniversary table, seating preference, dietary notes…"
                    />
                  </div>

                  <div className={styles.submitRow}>
                    <button type="submit" className="btn btn--primary">
                      <span>Request Reservation</span>
                    </button>
                    <a
                      href={buildWhatsAppUrl(whatsAppMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline-dark"
                    >
                      <MessageCircle size={15} strokeWidth={1.6} />
                      <span>Book on WhatsApp</span>
                    </a>
                  </div>

                  <p className={styles.disclaimer}>
                    Submitting this form prepares your booking request. A table is only
                    confirmed once Café Nova verifies availability directly with you.
                  </p>
                </form>
              )}
            </div>

            {/* Info Column */}
            <aside className={styles.infoCard}>
              <span className="eyebrow eyebrow--cream">Host Desk</span>
              <h2 className={styles.infoTitle}>Direct Hospitality</h2>
              <p className={styles.infoLead}>
                For same-day seating, larger family tables, or private celebrations,
                our team is delighted to assist you directly.
              </p>

              <ul className={styles.infoList}>
                <li>
                  <MapPin size={16} strokeWidth={1.5} className={styles.infoIcon} />
                  <div>
                    <strong>Address</strong>
                    <span>{siteConfig.contact.address}</span>
                  </div>
                </li>
                <li>
                  <Phone size={16} strokeWidth={1.5} className={styles.infoIcon} />
                  <div>
                    <strong>Telephone</strong>
                    <a href={siteConfig.contact.phoneHref}>
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li>
                  <Mail size={16} strokeWidth={1.5} className={styles.infoIcon} />
                  <div>
                    <strong>Email</strong>
                    <a href={`mailto:${siteConfig.contact.email}`}>
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
                <li>
                  <Clock size={16} strokeWidth={1.5} className={styles.infoIcon} />
                  <div>
                    <strong>Opening Hours</strong>
                    {siteConfig.contact.openingHours.map((slot) => (
                      <span key={slot.days} className={styles.hourLine}>
                        {slot.days}: {slot.hours}
                      </span>
                    ))}
                    <small className={styles.hoursNote}>
                      {siteConfig.contact.hoursNote}
                    </small>
                  </div>
                </li>
              </ul>

              <p className={styles.infoSignature}>We look forward to welcoming you.</p>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
