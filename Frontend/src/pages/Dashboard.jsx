import React from 'react';
import { Link } from 'react-router-dom';

const S = {
  page: { padding: '32px 24px 64px', maxWidth: '1180px', margin: '0 auto' },
  heroDark: { background: '#1d2d2a', borderRadius: '24px', padding: '44px 52px', marginBottom: '28px' },
  eyebrow: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', display: 'block' },
  tealEyebrow: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#0f766e', marginBottom: '12px', display: 'block' },
  h1: { fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '52px', lineHeight: '1.0', color: 'white', marginBottom: '16px' },
  sub: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '15px', lineHeight: '1.65', color: 'rgba(255,255,255,0.5)' },
  card: { background: 'white', borderRadius: '18px', padding: '28px', boxShadow: '0 2px 16px rgba(0,0,0,0.04)' },
  h2: { fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '32px', color: '#1a1f1d', marginBottom: '24px' },
  bodyMuted: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px', color: '#6b7280', lineHeight: '1.65' },
};

const Tag = ({ label, variant = 'default' }) => {
  const map = {
    default: { background: '#f3f4f6', color: '#374151', border: 'none' },
    teal: { background: 'rgba(15,118,110,0.08)', color: '#0f766e', border: '1px solid rgba(15,118,110,0.15)' },
    red: { background: 'rgba(220,38,38,0.08)', color: '#dc2626', border: '1px solid rgba(220,38,38,0.12)' },
  };
  return (
    <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', fontWeight: '600', padding: '4px 10px', borderRadius: '6px', ...map[variant] }}>
      {label}
    </span>
  );
};

const Dashboard = () => {
  return (
    <div style={S.page}>

      {/* Dark Hero */}
      <div style={S.heroDark}>
        <span style={S.eyebrow}>AI CENTER</span>
        <h1 style={S.h1}>See what the platform intelligence is noticing.</h1>
        <p style={S.sub}>AI-like insights summarize demand trends, helper readiness, urgency signals, and request recommendations.</p>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '20px', marginBottom: '28px' }}>
        {[
          { label: 'TREND PULSE', value: 'Web Development', desc: 'Most common support area based on active community requests.' },
          { label: 'URGENCY WATCH', value: '2', desc: 'Requests currently flagged high priority by the urgency detector.' },
          { label: 'MENTOR POOL', value: '2', desc: 'Trusted helpers with strong response history and contribution signals.' },
        ].map(s => (
          <div key={s.label} style={S.card}>
            <span style={S.tealEyebrow}>{s.label}</span>
            <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: s.label === 'TREND PULSE' ? '28px' : '36px', color: '#1a1f1d', marginBottom: '10px', lineHeight: '1.1' }}>{s.value}</p>
            <p style={S.bodyMuted}>{s.desc}</p>
          </div>
        ))}
      </div>

      {/* AI Recommendations */}
      <div style={S.card}>
        <span style={S.tealEyebrow}>AI RECOMMENDATIONS</span>
        <h2 style={S.h2}>Requests needing attention</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            { title: 'Need help', body: 'AI summary: Web Development request with high urgency. Best suited for members with relevant expertise.', tags: [['Web Development','teal'],['High','red']] },
            { title: 'Need help making my portfolio responsive before demo day', body: 'Responsive layout issue with a short deadline. Best helpers are frontend mentors comfortable with CSS grids and media queries.', tags: [['Web Development','teal'],['High','red']] },
            { title: 'Looking for Figma feedback on a volunteer event poster', body: 'A visual design critique request where feedback on hierarchy, spacing, and messaging would create the most value.', tags: [['Design','teal'],['Medium','default']] },
            { title: 'Need mock interview support for internship applications', body: 'Career coaching request focused on confidence-building, behavioral answers, and entry-level frontend interviews.', tags: [['Career','teal'],['Low','default']] },
          ].map(item => (
            <div key={item.title} style={{ background: '#f9fafb', borderRadius: '14px', padding: '20px 22px', border: '1px solid #f3f4f6' }}>
              <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '15px', color: '#1a1f1d', marginBottom: '8px' }}>{item.title}</p>
              <p style={{ ...S.bodyMuted, marginBottom: '14px' }}>{item.body}</p>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {item.tags.map(([label, variant]) => <Tag key={label} label={label} variant={variant} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
