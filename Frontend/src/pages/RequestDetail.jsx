import React from 'react';

const S = {
  page: { padding: '32px 24px 64px', maxWidth: '1180px', margin: '0 auto' },
  heroDark: { background: '#1d2d2a', borderRadius: '24px', padding: '44px 52px', marginBottom: '28px' },
  eyebrow: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', display: 'block' },
  h1: { fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '48px', lineHeight: '1.0', color: 'white', marginBottom: '16px' },
  sub: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '15px', lineHeight: '1.65', color: 'rgba(255,255,255,0.5)' },
  card: { background: 'white', borderRadius: '18px', padding: '28px 32px', boxShadow: '0 2px 16px rgba(0,0,0,0.04)' },
  tealEyebrow: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#0f766e', marginBottom: '12px', display: 'block' },
  h2: { fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '26px', color: '#1a1f1d', marginBottom: '20px' },
  bodyMuted: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px', color: '#6b7280', lineHeight: '1.65' },
};

const RequestDetail = () => {
  return (
    <div style={S.page}>
      {/* Dark Hero */}
      <div style={S.heroDark}>
        <span style={S.eyebrow}>REQUEST DETAIL</span>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          {[['Career', 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.5)'], ['Low', 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.5)'], ['Solved', 'rgba(15,118,110,0.25)', '#14b8a6']].map(([label, bg, color]) => (
            <span key={label} style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', fontWeight: '600', padding: '4px 10px', borderRadius: '6px', background: bg, color, border: '1px solid rgba(255,255,255,0.08)' }}>{label}</span>
          ))}
        </div>
        <h1 style={S.h1}>Need mock interview support for internship applications</h1>
        <p style={S.sub}>Applying to frontend internships and need someone to practice behavioral and technical interview questions with me.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.65fr', gap: '24px', alignItems: 'start' }}>

        {/* Left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* AI Summary */}
          <div style={S.card}>
            <span style={S.tealEyebrow}>AI SUMMARY</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '36px', height: '36px', background: '#0f766e', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '16px' }}>H</div>
              <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '14px', color: '#1a1f1d' }}>HelpHub AI</span>
            </div>
            <p style={{ ...S.bodyMuted, marginBottom: '16px' }}>
              Career coaching request focused on confidence-building, behavioral answers, and entry-level frontend interviews.
            </p>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {['Interview Prep', 'Career', 'Frontend'].map(t => (
                <span key={t} style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', fontWeight: '600', padding: '4px 10px', borderRadius: '6px', background: 'rgba(15,118,110,0.08)', color: '#0f766e', border: '1px solid rgba(15,118,110,0.15)' }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div style={S.card}>
            <span style={S.tealEyebrow}>ACTIONS</span>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button style={{ padding: '12px 24px', background: '#0f766e', color: 'white', border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: '700', fontFamily: "'Plus Jakarta Sans',sans-serif", cursor: 'pointer' }}>I can help</button>
              <button style={{ padding: '12px 24px', background: 'white', color: '#1a1f1d', border: '1px solid #e5e7eb', borderRadius: '12px', fontSize: '14px', fontWeight: '600', fontFamily: "'Plus Jakarta Sans',sans-serif", cursor: 'pointer' }}>Mark as solved</button>
            </div>
          </div>
        </div>

        {/* Right */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Requester */}
          <div style={S.card}>
            <span style={S.tealEyebrow}>REQUESTER</span>
            {/* empty per screenshot */}
          </div>

          {/* Helpers */}
          <div style={S.card}>
            <span style={S.tealEyebrow}>HELPERS</span>
            <h2 style={S.h2}>People ready to support</h2>

            {[
              { initials: 'AK', name: 'Ayesha Khan', skills: 'Figma, UI/UX, HTML/CSS', trust: 'Trust 100%', avatarBg: 'linear-gradient(135deg,#f59e0b,#fb7185)' },
              { initials: 'HA', name: 'Hassan Ali', skills: 'JavaScript, React, Git/GitHub', trust: 'Trust\n88%', avatarBg: '#f59e0b' },
            ].map(h => (
              <div key={h.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #f3f4f6', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: h.avatarBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '13px', flexShrink: 0 }}>{h.initials}</div>
                  <div>
                    <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '14px', color: '#1a1f1d', marginBottom: '2px' }}>{h.name}</p>
                    <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', color: '#9ca3af' }}>{h.skills}</p>
                  </div>
                </div>
                <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', fontWeight: '600', padding: '5px 12px', borderRadius: '8px', background: 'rgba(15,118,110,0.08)', color: '#0f766e', border: '1px solid rgba(15,118,110,0.15)', whiteSpace: 'pre-line', textAlign: 'center' }}>{h.trust}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default RequestDetail;
