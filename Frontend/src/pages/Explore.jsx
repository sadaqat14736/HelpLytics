import React from 'react';
import { Link } from 'react-router-dom';

const S = {
  page: { padding: '32px 24px 64px', maxWidth: '1180px', margin: '0 auto' },
  heroDark: { background: '#1d2d2a', borderRadius: '24px', padding: '44px 52px', marginBottom: '28px' },
  eyebrow: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', display: 'block' },
  h1: { fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '52px', lineHeight: '1.0', color: 'white', marginBottom: '16px' },
  sub: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '15px', lineHeight: '1.65', color: 'rgba(255,255,255,0.5)' },
  card: { background: 'white', borderRadius: '18px', padding: '28px 32px', boxShadow: '0 2px 16px rgba(0,0,0,0.04)' },
  bodyMuted: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px', color: '#6b7280', lineHeight: '1.65' },
};

const Tag = ({ label, variant = 'default' }) => {
  const map = {
    default: { background: '#f3f4f6', color: '#374151' },
    teal: { background: 'rgba(15,118,110,0.08)', color: '#0f766e', border: '1px solid rgba(15,118,110,0.15)' },
    red: { background: 'rgba(220,38,38,0.08)', color: '#dc2626', border: '1px solid rgba(220,38,38,0.12)' },
    orange: { background: 'rgba(234,88,12,0.08)', color: '#ea580c', border: '1px solid rgba(234,88,12,0.12)' },
    green: { background: 'rgba(21,128,61,0.08)', color: '#15803d', border: '1px solid rgba(21,128,61,0.12)' },
  };
  return (
    <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', fontWeight: '600', padding: '4px 10px', borderRadius: '6px', ...map[variant] }}>
      {label}
    </span>
  );
};

const requests = [
  { id: 1, category: 'Web Development', urgency: 'High', status: 'Solved', title: 'Need help', desc: 'helpn needed', user: 'Ayesha Khan', location: 'Karachi', helpers: 1 },
  { id: 2, category: 'Web Development', urgency: 'High', status: 'Solved', title: 'Need help making my portfolio responsive before demo day', desc: 'My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.', skills: ['HTML/CSS', 'Responsive', 'Portfolio'], user: 'Sara Noor', location: 'Karachi', helpers: 1 },
  { id: 3, category: 'Design', urgency: 'Medium', status: 'Open', title: 'Looking for Figma feedback on a volunteer event poster', desc: 'I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy.', skills: ['Figma', 'Poster', 'Design Review'], user: 'Ayesha Khan', location: 'Lahore', helpers: 1 },
  { id: 4, category: 'Career', urgency: 'Low', status: 'Solved', title: 'Need mock interview support for internship applications', desc: 'Applying to frontend internships and need someone to practice behavioral and technical interview questions with me.', skills: ['Interview Prep', 'Career', 'Frontend'], user: 'Sara Noor', location: 'Remote', helpers: 2 },
];

const Explore = () => {
  return (
    <div style={S.page}>
      {/* Dark Hero */}
      <div style={S.heroDark}>
        <span style={S.eyebrow}>EXPLORE / FEED</span>
        <h1 style={S.h1}>Browse help requests with filterable community context.</h1>
        <p style={S.sub}>Filter by category, urgency, skills, and location to surface the best matches.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '24px', alignItems: 'start' }}>

        {/* Sidebar Filters */}
        <div style={S.card}>
          <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#0f766e', marginBottom: '12px' }}>FILTERS</p>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '28px', color: '#1a1f1d', marginBottom: '24px' }}>Refine the feed</h2>

          {[
            { label: 'Category', type: 'select', opts: ['All categories', 'Web Development', 'Design', 'Career'] },
            { label: 'Urgency', type: 'select', opts: ['All urgency levels', 'High', 'Medium', 'Low'] },
            { label: 'Skills', type: 'input', placeholder: 'React, Figma, Git/GitHub' },
            { label: 'Location', type: 'input', placeholder: 'Karachi, Lahore, Remote' },
          ].map(f => (
            <div key={f.label} style={{ marginBottom: '18px' }}>
              <label style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px', display: 'block' }}>{f.label}</label>
              {f.type === 'select' ? (
                <div style={{ position: 'relative' }}>
                  <select style={{ width: '100%', padding: '10px 12px', border: '1px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', fontFamily: "'Plus Jakarta Sans',sans-serif", color: '#1a1f1d', appearance: 'none', outline: 'none', background: 'white' }}>
                    {f.opts.map(o => <option key={o}>{o}</option>)}
                  </select>
                  <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }}>▾</span>
                </div>
              ) : (
                <input placeholder={f.placeholder} style={{ width: '100%', padding: '10px 12px', border: '1px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', fontFamily: "'Plus Jakarta Sans',sans-serif", color: '#1a1f1d', outline: 'none', background: 'white', boxSizing: 'border-box' }} />
              )}
            </div>
          ))}
        </div>

        {/* Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {requests.map(r => (
            <div key={r.id} style={S.card}>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                <Tag label={r.category} variant="teal" />
                <Tag label={r.urgency} variant={r.urgency === 'High' ? 'red' : r.urgency === 'Medium' ? 'orange' : 'default'} />
                <Tag label={r.status} variant={r.status === 'Solved' ? 'green' : 'teal'} />
              </div>
              <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '16px', color: '#1a1f1d', marginBottom: '8px', lineHeight: '1.3' }}>{r.title}</p>
              <p style={{ ...S.bodyMuted, marginBottom: '12px' }}>{r.desc}</p>
              {r.skills && (
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  {r.skills.map(s => <Tag key={s} label={s} />)}
                </div>
              )}
              <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '14px', color: '#1a1f1d', marginBottom: '2px' }}>{r.user}</p>
                  <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', color: '#9ca3af' }}>{r.location} • {r.helpers} helper interested</p>
                </div>
                <Link to="/request-detail" style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '13px', color: '#1a1f1d', textDecoration: 'none' }}>Open details</Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Explore;
