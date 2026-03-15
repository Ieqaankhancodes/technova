import React from 'react';
import { Cpu, Zap, ShieldCheck, Users } from 'lucide-react';

const team = [
  { name: 'Malik Rehan Mulla', role: 'Developed Product cart & checkout page', emoji: '💻' },
  { name: 'Manjunath', role: 'Developed Home page & Product page', emoji: '🎨' },
  { name: 'Mustaqeem', role: 'Developed Shop Page', emoji: '⚙️' },
  { name: 'Machendra', role: 'Developed Contact Page', emoji: '📋' },
  { name: 'Abuzar', role: 'Developed About Us Page', emoji: '📋' },
];

const values = [
  { icon: <Cpu size={28} />, title: 'Innovation', desc: 'We bring the latest technology directly to your doorstep with curated collections of futuristic gadgets.' },
  { icon: <Zap size={28} />, title: 'Speed', desc: 'Fast delivery, instant checkout, and a seamless shopping experience from browsing to buying.' },
  { icon: <ShieldCheck size={28} />, title: 'Trust', desc: 'We prioritize quality and authenticity. Every product is verified before it reaches you.' },
  { icon: <Users size={28} />, title: 'Community', desc: 'Built by students, for everyone. TechNova is a college project showcasing real-world e-commerce.' },
];

const AboutUs = () => {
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
            About <span className="gradient-text">TechNova</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            A college exam project turned into a fully functional e-commerce experience.
            We are passionate about technology and building things that matter.
          </p>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', fontSize: '2rem' }}>Our Values</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>What drives us every day</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {values.map((v) => (
              <div key={v.title} className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                <div style={{
                  width: '60px', height: '60px', borderRadius: '16px',
                  background: 'linear-gradient(135deg, #a855f7, #6366f1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1.25rem auto', color: 'white'
                }}>
                  {v.icon}
                </div>
                <h3 style={{ marginBottom: '0.75rem', fontSize: '1.1rem' }}>{v.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '4rem 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', fontSize: '2rem' }}>Meet the Team</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>The people behind TechNova</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
            {team.map((member) => (
              <div key={member.name} className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                <div style={{
                  fontSize: '3rem', marginBottom: '1rem',
                  width: '72px', height: '72px', borderRadius: '50%',
                  background: 'var(--bg-primary)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto',
                  border: '1px solid var(--border)',
                }}>
                  {member.emoji}
                </div>
                <h4 style={{ marginBottom: '0.3rem', fontSize: '1rem' }}>{member.name}</h4>
                <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 500 }}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* College Badge */}
      <section style={{ padding: '4rem 0', textAlign: 'center' }}>
        <div className="container">
          <div style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, rgba(168,85,247,0.1), rgba(99,102,241,0.1))',
            border: '1px solid rgba(99,102,241,0.3)',
            borderRadius: '16px', padding: '2rem 3rem',
          }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>🎓 College Project</p>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Built for <span className="gradient-text">Real Learning</span></h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '400px' }}>
              TechNova demonstrates a fully functional React e-commerce application
              with cart management, routing, and Google Sheets integration.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutUs;
