import React from 'react';

const S = {
  page: { padding: '32px 24px 64px', maxWidth: '1180px', margin: '0 auto' },
  heroDark: { background: '#1d2d2a', borderRadius: '24px', padding: '44px 52px', marginBottom: '28px' },
  eyebrow: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', display: 'block' },
  tealEyebrow: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#0f766e', marginBottom: '12px', display: 'block' },
  h1: { fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '52px', lineHeight: '1.0', color: 'white', marginBottom: '16px' },
  sub: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '15px', lineHeight: '1.65', color: 'rgba(255,255,255,0.5)' },
  card: { background: 'white', borderRadius: '18px', padding: '28px 32px', boxShadow: '0 2px 16px rgba(0,0,0,0.04)' },
  h2: { fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '32px', color: '#1a1f1d', marginBottom: '28px' },
  bodyMuted: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px', color: '#6b7280', lineHeight: '1.65' },
  label: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px', color: '#6b7280', marginBottom: '8px', display: 'block', fontWeight: '500' },
  input: { width: '100%', padding: '12px 14px', border: '1px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', fontFamily: "'Plus Jakarta Sans',sans-serif", color: '#1a1f1d', outline: 'none', background: 'white', boxSizing: 'border-box' },
};

const Profile = () => {
  return (
    <div style={S.page}>
      {/* Dark Hero */}
      <div style={S.heroDark}>
        <span style={S.eyebrow}>PROFILE</span>
        <h1 style={S.h1}>Ayesha Khan</h1>
        <p style={S.sub}>Both • Karachi</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '24px' }}>

        {/* Left - Public Profile */}
        <div style={S.card}>
          <span style={S.tealEyebrow}>PUBLIC PROFILE</span>
          <h2 style={S.h2}>Skills and reputation</h2>

          <div style={{ borderBottom: '1px solid #f3f4f6', paddingBottom: '16px', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={S.bodyMuted}>Trust score</span>
            <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '15px', color: '#1a1f1d' }}>100%</span>
          </div>
          <div style={{ borderBottom: '1px solid #f3f4f6', paddingBottom: '16px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={S.bodyMuted}>Contributions</span>
            <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '15px', color: '#1a1f1d' }}>35</span>
          </div>

          <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '14px', color: '#1a1f1d', marginBottom: '10px' }}>Skills</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
            {['Figma', 'UI/UX', 'HTML/CSS', 'Career Guidance'].map(s => (
              <span key={s} style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '13px', fontWeight: '600', padding: '5px 12px', borderRadius: '8px', background: 'rgba(15,118,110,0.07)', color: '#0f766e', border: '1px solid rgba(15,118,110,0.12)' }}>{s}</span>
            ))}
          </div>

          <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '14px', color: '#1a1f1d', marginBottom: '10px' }}>Badges</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['Design Ally', 'Fast Responder', 'Top Mentor'].map(b => (
              <span key={b} style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '13px', fontWeight: '600', padding: '5px 12px', borderRadius: '8px', background: 'rgba(15,118,110,0.07)', color: '#0f766e', border: '1px solid rgba(15,118,110,0.12)' }}>{b}</span>
            ))}
          </div>
        </div>

        {/* Right - Edit Profile */}
        <div style={S.card}>
          <span style={S.tealEyebrow}>EDIT PROFILE</span>
          <h2 style={S.h2}>Update your identity</h2>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={S.label}>Name</label>
                <input defaultValue="Ayesha Khan" style={S.input} />
              </div>
              <div>
                <label style={S.label}>Location</label>
                <input defaultValue="Karachi" style={S.input} />
              </div>
            </div>
            <div>
              <label style={S.label}>Skills</label>
              <input defaultValue="Figma, UI/UX, HTML/CSS, Career Guidance" style={S.input} />
            </div>
            <div>
              <label style={S.label}>Interests</label>
              <input defaultValue="Hackathons, UI/UX, Community Building" style={S.input} />
            </div>
            <button type="button" style={{ marginTop: '8px', padding: '14px', background: '#0f766e', color: 'white', border: 'none', borderRadius: '12px', fontSize: '15px', fontWeight: '700', fontFamily: "'Plus Jakarta Sans',sans-serif", cursor: 'pointer' }}>
              Save profile
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Profile;
