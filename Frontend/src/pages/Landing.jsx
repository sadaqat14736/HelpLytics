import React from 'react';
import { Link } from 'react-router-dom';

const S = {
  page: { padding: '32px 24px 64px', maxWidth: '1180px', margin: '0 auto' },
  heroDark: {
    background: '#1d2d2a',
    borderRadius: '28px',
    padding: '48px 52px',
    marginBottom: '32px',
    position: 'relative',
    overflow: 'hidden',
  },
  eyebrow: {
    fontFamily: "'Plus Jakarta Sans',sans-serif",
    fontWeight: '700',
    fontSize: '11px',
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.45)',
    marginBottom: '16px',
    display: 'block',
  },
  h1: {
    fontFamily: "'Space Grotesk',sans-serif",
    fontWeight: '800',
    fontSize: '54px',
    lineHeight: '1.0',
    color: 'white',
    marginBottom: '20px',
  },
  sub: {
    fontFamily: "'Plus Jakarta Sans',sans-serif",
    fontSize: '16px',
    lineHeight: '1.65',
    color: 'rgba(255,255,255,0.5)',
    maxWidth: '520px',
  },
  card: {
    background: 'white',
    borderRadius: '22px',
    padding: '28px',
    boxShadow: '0 2px 20px rgba(0,0,0,0.05)',
  },
  tealEyebrow: {
    fontFamily: "'Plus Jakarta Sans',sans-serif",
    fontWeight: '700',
    fontSize: '11px',
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    color: '#0f766e',
    marginBottom: '12px',
    display: 'block',
  },
  h2: {
    fontFamily: "'Space Grotesk',sans-serif",
    fontWeight: '800',
    fontSize: '36px',
    lineHeight: '1.05',
    color: '#1a1f1d',
    marginBottom: '24px',
  },
  bodyText: {
    fontFamily: "'Plus Jakarta Sans',sans-serif",
    fontSize: '14px',
    lineHeight: '1.65',
    color: '#6b7280',
  },
};

const Tag = ({ label, variant = 'default' }) => {
  const styles = {
    default: { background: '#f3f4f6', color: '#374151' },
    teal: { background: 'rgba(15,118,110,0.08)', color: '#0f766e', border: '1px solid rgba(15,118,110,0.15)' },
    red: { background: 'rgba(220,38,38,0.08)', color: '#dc2626', border: '1px solid rgba(220,38,38,0.12)' },
    orange: { background: 'rgba(234,88,12,0.08)', color: '#ea580c', border: '1px solid rgba(234,88,12,0.12)' },
    green: { background: 'rgba(21,128,61,0.08)', color: '#15803d', border: '1px solid rgba(21,128,61,0.12)' },
  };
  return (
    <span style={{
      fontFamily: "'Plus Jakarta Sans',sans-serif",
      fontSize: '12px',
      fontWeight: '600',
      padding: '4px 10px',
      borderRadius: '6px',
      ...styles[variant],
    }}>
      {label}
    </span>
  );
};

const RequestCard = ({ category, urgency, status, title, desc, skills, user, location, helpers }) => (
  <div style={{ ...S.card, flex: '1', minWidth: '220px' }}>
    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
      <Tag label={category} variant="teal" />
      <Tag label={urgency} variant={urgency === 'High' ? 'red' : urgency === 'Medium' ? 'orange' : 'default'} />
      <Tag label={status} variant={status === 'Solved' ? 'green' : 'teal'} />
    </div>
    <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '15px', color: '#1a1f1d', marginBottom: '8px', lineHeight: '1.3' }}>{title}</p>
    {desc && <p style={{ ...S.bodyText, marginBottom: '12px' }}>{desc}</p>}
    {skills && (
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        {skills.map(s => <Tag key={s} label={s} />)}
      </div>
    )}
    <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '8px' }}>
      <div>
        <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '13px', color: '#1a1f1d', marginBottom: '2px' }}>{user}</p>
        <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', color: '#9ca3af' }}>{location} • {helpers} helper interested</p>
      </div>
      <Link to="/request-detail" style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '13px', color: '#1a1f1d', textDecoration: 'none' }}>Open details</Link>
    </div>
  </div>
);

const Landing = () => {
  return (
    <div style={S.page}>

      {/* Two-col hero */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.72fr', gap: '24px', marginBottom: '32px' }}>

        {/* Left hero */}
        <div style={{ background: 'rgba(255,255,255,0.55)', borderRadius: '28px', padding: '48px 52px', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.7)' }}>
          <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#9ca3af', marginBottom: '20px', display: 'block' }}>SMIT GRAND CODING NIGHT 2026</span>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '60px', lineHeight: '0.97', color: '#1a1f1d', marginBottom: '20px' }}>
            Find help faster.<br />Become help that matters.
          </h1>
          <p style={{ ...S.bodyText, marginBottom: '32px', maxWidth: '460px', fontSize: '15px' }}>
            HelpHub AI is a community-powered support network for students, mentors, creators, and builders. Ask for help, offer help, track impact, and let AI surface smarter matches across the platform.
          </p>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '40px' }}>
            <Link to="/auth" style={{ padding: '12px 22px', background: '#1a1f1d', color: 'white', borderRadius: '10px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '14px', textDecoration: 'none' }}>Open product demo</Link>
            <Link to="/create-request" style={{ padding: '12px 22px', background: 'white', color: '#1a1f1d', border: '1px solid #e5e7eb', borderRadius: '10px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '14px', textDecoration: 'none' }}>Post a request</Link>
          </div>
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px' }}>
            {[
              { label: 'MEMBERS', value: '384+', desc: 'Students, mentors, and helpers in the loop.' },
              { label: 'REQUESTS', value: '72+', desc: 'Support posts shared across learning journeys.' },
              { label: 'SOLVED', value: '69+', desc: 'Problems resolved through fast community action.' },
            ].map(s => (
              <div key={s.label} style={{ background: 'rgba(255,255,255,0.7)', borderRadius: '16px', padding: '20px', border: '1px solid rgba(255,255,255,0.9)' }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>{s.label}</span>
                <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '30px', color: '#1a1f1d', marginBottom: '6px' }}>{s.value}</p>
                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', color: '#9ca3af', lineHeight: '1.5' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right hero - dark */}
        <div style={{ ...S.heroDark, marginBottom: 0 }}>
          {/* Golden orb */}
          <div style={{ position: 'absolute', top: '28px', right: '28px', width: '52px', height: '52px', borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #fde68a, #f59e0b)' }} />
          <span style={{ ...S.eyebrow }}>LIVE PRODUCT FEEL</span>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '40px', lineHeight: '1.05', color: 'white', marginBottom: '16px' }}>More than a form. More like an ecosystem.</h2>
          <p style={{ ...S.sub, marginBottom: '28px' }}>A polished multi-page experience inspired by product platforms, with AI summaries, trust scores, contribution signals, notifications, and leaderboard momentum built directly in HTML, CSS, JavaScript, and LocalStorage.</p>
          {[
            { title: 'AI request intelligence', body: 'Auto-categorization, urgency detection, tags, rewrite suggestions, and trend snapshots.' },
            { title: 'Community trust graph', body: 'Badges, helper rankings, trust score boosts, and visible contribution history.' },
            { title: '100%', body: 'Top trust score currently active across the sample mentor network.' },
          ].map(f => (
            <div key={f.title} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '14px', padding: '18px 20px', marginBottom: '10px' }}>
              <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '15px', color: 'white', marginBottom: '6px' }}>{f.title}</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: '1.6' }}>{f.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Core Flow */}
      <div style={{ marginBottom: '40px' }}>
        <span style={{ ...S.tealEyebrow }}>CORE FLOW</span>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ ...S.h2, marginBottom: 0, fontSize: '32px' }}>From struggling alone to solving together</h2>
          <button style={{ padding: '10px 18px', background: 'white', border: '1px solid #e5e7eb', borderRadius: '10px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '600', fontSize: '13px', color: '#1a1f1d', cursor: 'pointer' }}>Try onboarding AI</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px' }}>
          {[
            { title: 'Ask for help clearly', body: 'Create structured requests with category, urgency, AI suggestions, and tags that attract the right people.' },
            { title: 'Discover the right people', body: 'Use the explore feed, helper lists, notifications, and messaging to move quickly once a match happens.' },
            { title: 'Track real contribution', body: 'Trust scores, badges, solved requests, and rankings help the community recognize meaningful support.' },
          ].map(f => (
            <div key={f.title} style={{ ...S.card }}>
              <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '16px', color: '#1a1f1d', marginBottom: '10px' }}>{f.title}</p>
              <p style={{ ...S.bodyText }}>{f.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Requests */}
      <div>
        <span style={{ ...S.tealEyebrow }}>FEATURED REQUESTS</span>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ ...S.h2, marginBottom: 0, fontSize: '32px' }}>Community problems currently in motion</h2>
          <Link to="/explore" style={{ padding: '10px 18px', background: 'white', border: '1px solid #e5e7eb', borderRadius: '10px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '600', fontSize: '13px', color: '#1a1f1d', textDecoration: 'none' }}>View full feed</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px' }}>
          <RequestCard category="Web Development" urgency="High" status="Solved" title="Need help" desc="helpn needed" user="Ayesha Khan" location="Karachi" helpers={1} />
          <RequestCard category="Web Development" urgency="High" status="Solved" title="Need help making my portfolio responsive before demo day" desc="My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening." skills={['HTML/CSS','Responsive','Portfolio']} user="Sara Noor" location="Karachi" helpers={1} />
          <RequestCard category="Design" urgency="Medium" status="Open" title="Looking for Figma feedback on a volunteer event poster" desc="I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy." skills={['Figma','Poster','Design Review']} user="Ayesha Khan" location="Lahore" helpers={1} />
        </div>
      </div>

      <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '13px', color: '#9ca3af', textAlign: 'center', marginTop: '60px' }}>
        HelpHub AI is built as a premium-feel, multi-page community support product using HTML, CSS, JavaScript, and LocalStorage.
      </p>
    </div>
  );
};

export default Landing;
