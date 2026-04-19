import React from 'react';

const S = {
  page: { padding: '32px 24px 64px', maxWidth: '1180px', margin: '0 auto' },
  heroDark: { background: '#1d2d2a', borderRadius: '24px', padding: '44px 52px', marginBottom: '28px' },
  eyebrow: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', display: 'block' },
  h1: { fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '52px', lineHeight: '1.0', color: 'white', marginBottom: '16px' },
  sub: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '15px', lineHeight: '1.65', color: 'rgba(255,255,255,0.5)' },
  card: { background: 'white', borderRadius: '18px', padding: '28px 32px', boxShadow: '0 2px 16px rgba(0,0,0,0.04)' },
  tealEyebrow: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#0f766e', marginBottom: '12px', display: 'block' },
  h2: { fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '32px', color: '#1a1f1d', marginBottom: '24px' },
  bodyMuted: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px', color: '#6b7280', lineHeight: '1.65' },
};

const Leaderboard = () => {
  return (
    <div style={S.page}>
      {/* Dark Hero */}
      <div style={S.heroDark}>
        <span style={S.eyebrow}>LEADERBOARD</span>
        <h1 style={S.h1}>Recognize the people who keep the community moving.</h1>
        <p style={S.sub}>Trust score, contribution count, and badges create visible momentum for reliable helpers.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>

        {/* Left - Rankings */}
        <div style={S.card}>
          <span style={S.tealEyebrow}>TOP HELPERS</span>
          <h2 style={S.h2}>Rankings</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { rank: 2, initials: 'HA', name: 'Hassan Ali', skills: 'JavaScript, React, Git/GitHub', trust: '88%', contributions: '24 contributions', avatarBg: '#1d2d2a', avatarColor: 'white' },
              { rank: 3, initials: 'SN', name: 'Sara Noor', skills: 'Python, Data Analysis', trust: '74%', contributions: '11 contributions', avatarBg: '#f59e0b', avatarColor: 'white' },
            ].map(p => (
              <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: p.avatarBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: p.avatarColor, fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '14px', flexShrink: 0 }}>
                    {p.initials}
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '14px', color: '#1a1f1d', marginBottom: '2px' }}>#{p.rank} {p.name}</p>
                    <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', color: '#9ca3af' }}>{p.skills}</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '15px', color: '#1a1f1d', marginBottom: '2px' }}>{p.trust}</p>
                  <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', color: '#9ca3af' }}>{p.contributions}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Badge System */}
        <div style={S.card}>
          <span style={S.tealEyebrow}>BADGE SYSTEM</span>
          <h2 style={S.h2}>Trust and achievement</h2>

          {[
            { name: 'Hassan Ali', badges: 'Code Rescuer • Bug Hunter', pct: 88 },
            { name: 'Sara Noor', badges: 'Community Voice', pct: 74 },
          ].map((p, i) => (
            <div key={p.name} style={{ background: '#f9fafb', borderRadius: '14px', padding: '20px', marginBottom: '14px', border: '1px solid #f3f4f6' }}>
              <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '15px', color: '#1a1f1d', marginBottom: '4px' }}>{p.name}</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '13px', color: '#9ca3af', marginBottom: '14px' }}>{p.badges}</p>
              {/* Progress bar */}
              <div style={{ height: '10px', background: '#e5e7eb', borderRadius: '999px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${p.pct}%`, background: 'linear-gradient(90deg, #f59e0b, #0f766e)', borderRadius: '999px' }}></div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Leaderboard;
