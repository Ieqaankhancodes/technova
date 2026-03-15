import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle } from 'lucide-react';

const faqs = [
  { q: 'Is this a real store?', a: 'TechNova is a college project demo. No real purchases are made — orders are recorded via Google Sheets for demonstration purposes.' },
  { q: 'How does checkout work?', a: 'The checkout form collects your details and sends them to a Google Sheet via a web app script — simulating a real order flow.' },
  { q: 'Which brands do you carry?', a: 'We currently feature products from Shwetdhanya and Soha, curated for the demo catalog.' },
  { q: 'Can I contribute to the project?', a: 'This is a college exam project. Feel free to fork it and build your own version!' },
];

const ContactUs = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
  };

  return (
    <div style={{ paddingBottom: '4rem' }}>

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
        padding: '5rem 0',
        textAlign: 'center',
        borderBottom: '1px solid var(--border)',
      }}>
        <div className="container animate-fade-in">
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '1rem' }}>
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '550px', margin: '0 auto' }}>
            Have a question or want to discuss the project? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start' }}>

            {/* Form */}
            <div className="glass-card" style={{ padding: '2.5rem' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                  <CheckCircle size={56} style={{ color: 'var(--accent)', margin: '0 auto 1.5rem auto', display: 'block' }} />
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Thanks, <strong style={{ color: 'var(--text-primary)' }}>{form.name}</strong>! We'll get back to you soon.
                  </p>
                  <button
                    className="btn-secondary"
                    style={{ marginTop: '1.5rem' }}
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <>
                  <h2 style={{ marginBottom: '0.5rem', fontSize: '1.5rem' }}>Send a Message</h2>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' }}>Fill in the form and we'll respond shortly.</p>
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Your Name</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="e.g. Ieqaan Khan"
                        value={form.name}
                        onChange={handleChange}
                        required
                        style={{ width: '100%' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                        style={{ width: '100%' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Message</label>
                      <textarea
                        name="message"
                        placeholder="Write your message here..."
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        style={{
                          width: '100%',
                          background: 'var(--bg-primary)',
                          border: '1px solid var(--border)',
                          color: 'var(--text-primary)',
                          padding: '0.75rem 1rem',
                          borderRadius: '8px',
                          outline: 'none',
                          resize: 'vertical',
                          fontFamily: 'inherit',
                          fontSize: '1rem',
                          transition: 'border-color 0.2s',
                        }}
                        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                      />
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                      <Send size={18} /> Send Message
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{
                  width: '48px', height: '48px', flexShrink: 0, borderRadius: '12px',
                  background: 'linear-gradient(135deg, #a855f7, #6366f1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                }}>
                  <Mail size={22} />
                </div>
                <div>
                  <h4 style={{ marginBottom: '0.3rem' }}>Email Us</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>team@technova-demo.com</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.3rem' }}>We respond within 24 hours.</p>
                </div>
              </div>

              <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{
                  width: '48px', height: '48px', flexShrink: 0, borderRadius: '12px',
                  background: 'linear-gradient(135deg, #a855f7, #6366f1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                }}>
                  <MessageSquare size={22} />
                </div>
                <div>
                  <h4 style={{ marginBottom: '0.3rem' }}>Project Info</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>This is a college exam project.</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.3rem' }}>Built with React, Vite & React Router.</p>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="glass-card" style={{
                padding: '2rem', textAlign: 'center',
                background: 'linear-gradient(135deg, rgba(168,85,247,0.05), rgba(99,102,241,0.05))',
              }}>
                <p style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🎓</p>
                <h4 style={{ marginBottom: '0.3rem' }}>College Project</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Created as part of a Computer Science exam to demonstrate full-stack e-commerce concepts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '3rem 0', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', fontSize: '2rem' }}>FAQ</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>Frequently asked questions</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="glass-card"
                style={{ padding: '1.25rem 1.5rem', cursor: 'pointer' }}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontWeight: 600, fontSize: '0.95rem' }}>{faq.q}</h4>
                  <span style={{ color: 'var(--accent)', fontSize: '1.25rem', lineHeight: 1 }}>
                    {openFaq === i ? '−' : '+'}
                  </span>
                </div>
                {openFaq === i && (
                  <p style={{ color: 'var(--text-secondary)', marginTop: '0.75rem', fontSize: '0.9rem', lineHeight: '1.6' }}>
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default ContactUs;
