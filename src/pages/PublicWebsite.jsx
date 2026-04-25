import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, CheckCircle2, Star, ArrowRight, Phone, Mail, MapPin, Clock, Camera, Wind, Repeat, ChevronDown, Send } from 'lucide-react';

const SERVICES = [
  {
    title: 'Single Room Clean',
    price: 'From £50',
    description: 'Pre-inspection, vacuuming, targeted pre-treatment, controlled rinse/extraction, and aftercare guidance.',
    icon: Sparkles,
  },
  {
    title: 'Multi-Room Refresh',
    price: 'From £115',
    description: 'Comprehensive multi-area domestic clean built around inspection, fibre-safe methods, and thorough extraction.',
    icon: CheckCircle2,
  },
  {
    title: 'Stairs & Landing',
    price: 'From £75',
    description: 'Specialist clean for high-wear stair areas with careful edge work, agitation, and soil extraction.',
    icon: ArrowRight,
  },
  {
    title: 'Stain Protection',
    price: 'From £15/room',
    description: 'Post-clean stain protection applied where textile type and condition make it appropriate.',
    icon: ShieldCheck,
  },
  {
    title: 'Deodorising',
    price: 'From £10/room',
    description: 'Odour reduction treatment after assessment of source, severity, and fibre compatibility.',
    icon: Wind,
  },
  {
    title: 'Maintenance Plans',
    price: 'Bi-Monthly',
    description: 'Recurring maintenance for high-use rooms, stairs, pet zones, and rental units with priority booking.',
    icon: Repeat,
  },
];

const PROCESS_STEPS = [
  'Pre-qualification and risk assessment before we arrive',
  'Documented arrival inspection with photographs',
  'Fibre identification and colourfastness testing',
  'Thorough dry soil removal before any wet process',
  'Targeted, fibre-safe pre-treatment',
  'Controlled extraction with low-residue results',
  'Drying management and aftercare guidance',
  'Automated follow-up and maintenance scheduling',
];

const FAQS = [
  { q: 'How long does carpet cleaning take?', a: 'A typical single room takes 30–45 minutes. Multi-room jobs including stairs usually take 1.5–3 hours depending on size and condition.' },
  { q: 'How long until carpets are dry?', a: 'Most carpets dry within 4–8 hours depending on ventilation, heating, fibre type, and humidity. We provide clear drying guidance after every clean.' },
  { q: 'Do you clean wool carpets?', a: 'We only clean wool and delicate fibres when we have confirmed fibre type, passed colourfastness testing, and selected an appropriate low-risk method. We decline work that exceeds our equipment or training level.' },
  { q: 'Is stain protection worth it?', a: 'Stain protection improves resistance and cleanability but does not make textiles stain-proof. It\'s most effective on high-traffic and pet areas.' },
  { q: 'Do you offer guarantees?', a: 'We guarantee careful inspection, fibre-safe method selection, documented pre-testing, and transparent communication. We do not guarantee impossible outcomes like permanent stain removal or odour elimination from subfloor contamination.' },
];

export default function PublicWebsite() {
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    name: '', phone: '', email: '', postcode: '',
    rooms: '1', hasStairs: false, message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="public-page">
      {/* Navigation */}
      <nav className="public-nav">
        <div className="flex items-center gap-md">
          <div className="sidebar-brand-icon">FC</div>
          <div>
            <div className="font-display font-bold" style={{ fontSize: '1.1rem' }}>FibreCraft Cleaning</div>
            <div className="text-xs text-tertiary">Premium Textile Care</div>
          </div>
        </div>
        <div className="flex items-center gap-lg" style={{ fontSize: '0.88rem' }}>
          <a href="#services" className="text-secondary" style={{ textDecoration: 'none' }}>Services</a>
          <a href="#process" className="text-secondary" style={{ textDecoration: 'none' }}>Our Process</a>
          <a href="#faq" className="text-secondary" style={{ textDecoration: 'none' }}>FAQ</a>
          <a href="#booking" className="btn btn-primary btn-sm">Book Now</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-section">
        <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto' }}>
          <div className="badge badge-accent mb-lg" style={{ margin: '0 auto var(--space-lg)' }}>
            <ShieldCheck size={12} /> Fibre-Safe · Documented · Low-Residue
          </div>
          <h1 className="hero-title">
            Scientific Carpet & Upholstery Cleaning for Homes That Deserve Better
          </h1>
          <p className="hero-subtitle">
            Every job begins with structured inspection, fibre assessment, and documented care. 
            No shortcuts, no reckless chemistry, no surprises.
          </p>
          <div className="flex gap-md" style={{ justifyContent: 'center' }}>
            <a href="#booking" className="btn btn-primary btn-lg">
              <Send size={18} /> Request a Quote
            </a>
            <a href="#process" className="btn btn-secondary btn-lg">
              Our Process <ArrowRight size={18} />
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex gap-xl items-center" style={{ justifyContent: 'center', marginTop: 'var(--space-2xl)' }}>
            <div className="flex items-center gap-sm text-sm text-secondary">
              <ShieldCheck size={16} style={{ color: 'var(--accent-primary)' }} />
              Fully Insured
            </div>
            <div className="flex items-center gap-sm text-sm text-secondary">
              <Camera size={16} style={{ color: 'var(--accent-primary)' }} />
              Documented Process
            </div>
            <div className="flex items-center gap-sm text-sm text-secondary">
              <CheckCircle2 size={16} style={{ color: 'var(--accent-primary)' }} />
              Process Guarantee
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">
          Premium textile care with transparent pricing. Every service includes pre-inspection, 
          fibre-safe methods, and documented results.
        </p>
        <div className="grid-3 gap-lg">
          {SERVICES.map(service => {
            const Icon = service.icon;
            return (
              <div key={service.title} className="service-card">
                <div className="service-card-icon"><Icon size={24} /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="price-tag">{service.price}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section id="process" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section">
          <h2 className="section-title">Our 8-Step Process</h2>
          <p className="section-subtitle">
            Every job follows a structured, documented procedure. No shortcuts, no surprises.
          </p>
          <div style={{ maxWidth: 600, margin: '0 auto' }}>
            {PROCESS_STEPS.map((step, idx) => (
              <div key={idx} className="flex items-center gap-lg" style={{
                padding: 'var(--space-md) 0',
                borderBottom: idx < PROCESS_STEPS.length - 1 ? '1px solid var(--border-subtle)' : 'none'
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'var(--accent-dim)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  color: 'var(--accent-primary)', fontFamily: 'var(--font-display)',
                  fontWeight: 700, fontSize: '0.88rem', flexShrink: 0,
                }}>
                  {idx + 1}
                </div>
                <span className="text-sm">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">Honest answers. No overpromises.</p>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          {FAQS.map((faq, idx) => (
            <div key={idx} className="card mb-sm" style={{ cursor: 'pointer' }}
              onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-sm">{faq.q}</span>
                <ChevronDown size={16} style={{
                  color: 'var(--text-tertiary)',
                  transform: expandedFaq === idx ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s'
                }} />
              </div>
              {expandedFaq === idx && (
                <p className="text-sm text-secondary mt-md animate-slide-up">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Booking Form */}
      <section id="booking" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section">
          <h2 className="section-title">Request a Quote</h2>
          <p className="section-subtitle">
            Tell us about your space and we'll provide a structured quote within 24 hours.
          </p>

          {submitted ? (
            <div className="booking-form" style={{ textAlign: 'center' }}>
              <CheckCircle2 size={48} style={{ color: 'var(--success)', margin: '0 auto var(--space-lg)' }} />
              <h3 className="font-display" style={{ fontSize: '1.3rem' }}>Quote Request Received</h3>
              <p className="text-sm text-secondary mt-md">
                We'll review your details and send a structured quote within 24 hours. 
                The quote will include a pre-inspection plan and any risk observations.
              </p>
            </div>
          ) : (
            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>
                  <input required value={bookingForm.name}
                    onChange={e => setBookingForm({ ...bookingForm, name: e.target.value })}
                    placeholder="Full name" />
                </div>
                <div className="form-group">
                  <label>Postcode</label>
                  <input required value={bookingForm.postcode}
                    onChange={e => setBookingForm({ ...bookingForm, postcode: e.target.value })}
                    placeholder="e.g. SW1A 1AA" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" required value={bookingForm.phone}
                    onChange={e => setBookingForm({ ...bookingForm, phone: e.target.value })}
                    placeholder="07..." />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" required value={bookingForm.email}
                    onChange={e => setBookingForm({ ...bookingForm, email: e.target.value })}
                    placeholder="your@email.com" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Number of Rooms</label>
                  <select value={bookingForm.rooms}
                    onChange={e => setBookingForm({ ...bookingForm, rooms: e.target.value })}>
                    <option value="1">1 Room</option>
                    <option value="2">2 Rooms</option>
                    <option value="3">3 Rooms</option>
                    <option value="4">4+ Rooms</option>
                  </select>
                </div>
                <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
                  <div className="form-check" style={{ paddingBottom: 10 }}>
                    <input type="checkbox" id="pub-stairs" checked={bookingForm.hasStairs}
                      onChange={e => setBookingForm({ ...bookingForm, hasStairs: e.target.checked })} />
                    <label htmlFor="pub-stairs">Include stairs & landing</label>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Additional Details</label>
                <textarea value={bookingForm.message}
                  onChange={e => setBookingForm({ ...bookingForm, message: e.target.value })}
                  placeholder="Fibre types, stain history, pet info, access notes, upholstery needs..."
                  rows={4} />
              </div>
              <button type="submit" className="btn btn-primary btn-lg w-full">
                <Send size={18} /> Submit Quote Request
              </button>
              <p className="text-xs text-tertiary mt-md" style={{ textAlign: 'center' }}>
                We'll respond within 24 hours with a structured quote and pre-inspection plan.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="public-footer">
        <div className="flex items-center gap-md" style={{ justifyContent: 'center', marginBottom: 'var(--space-md)' }}>
          <div className="sidebar-brand-icon" style={{ width: 32, height: 32, fontSize: '0.9rem' }}>FC</div>
          <span className="font-display font-bold">FibreCraft Cleaning</span>
        </div>
        <p>Premium textile care · Fibre-safe methods · Documented process</p>
        <p className="mt-sm">© {new Date().getFullYear()} FibreCraft Cleaning. All rights reserved.</p>
      </footer>
    </div>
  );
}
