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
  label: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px', color: '#6b7280', marginBottom: '8px', display: 'block', fontWeight: '500' },
};

const Messages = () => {
  return (
    <div style={S.page}>
      {/* Dark Hero */}
      <div style={S.heroDark}>
        <span style={S.eyebrow}>INTERACTION / MESSAGING</span>
        <h1 style={S.h1}>Keep support moving through direct communication.</h1>
        <p style={S.sub}>Basic messaging gives helpers and requesters a clear follow-up path once a match happens.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '24px' }}>

        {/* Left - Conversation stream */}
        <div style={S.card}>
          <span style={S.tealEyebrow}>CONVERSATION STREAM</span>
          <h2 style={S.h2}>Recent messages</h2>

          {[
            { from: 'Ayesha Khan', to: 'Sara Noor', msg: 'I checked your portfolio request. Share the breakpoint screenshots and I can suggest fixes.', time: '09:45\nAM' },
            { from: 'Hassan Ali', to: 'Ayesha Khan', msg: 'Your event poster concept is solid. I would tighten the CTA and reduce the background texture.', time: '11:10\nAM' },
          ].map((m, i) => (
            <div key={i} style={{ borderBottom: i === 0 ? '1px solid #f3f4f6' : 'none', paddingBottom: '20px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '14px', color: '#1a1f1d', marginBottom: '8px' }}>
                  {m.from} → {m.to}
                </p>
                <p style={S.bodyMuted}>{m.msg}</p>
              </div>
              <div style={{ minWidth: '56px', height: '56px', background: '#f3f4f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '12px', color: '#374151', whiteSpace: 'pre-line', textAlign: 'center', lineHeight: '1.3' }}>{m.time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right - Send message */}
        <div style={S.card}>
          <span style={S.tealEyebrow}>SEND MESSAGE</span>
          <h2 style={S.h2}>Start a conversation</h2>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <label style={S.label}>To</label>
              <div style={{ position: 'relative' }}>
                <select style={{ width: '100%', padding: '12px 14px', border: '1px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', fontFamily: "'Plus Jakarta Sans',sans-serif", color: '#1a1f1d', appearance: 'none', outline: 'none', background: 'white' }}>
                  <option>Ayesha Khan</option>
                  <option>Hassan Ali</option>
                  <option>Sara Noor</option>
                </select>
                <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }}>▾</span>
              </div>
            </div>
            <div>
              <label style={S.label}>Message</label>
              <textarea placeholder="Share support details, ask for files, or suggest next steps." style={{ width: '100%', padding: '12px 14px', border: '1px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', fontFamily: "'Plus Jakarta Sans',sans-serif", color: '#1a1f1d', outline: 'none', background: 'white', minHeight: '140px', resize: 'vertical', boxSizing: 'border-box' }}></textarea>
            </div>
            <button type="button" style={{ padding: '14px', background: '#0f766e', color: 'white', border: 'none', borderRadius: '12px', fontSize: '15px', fontWeight: '700', fontFamily: "'Plus Jakarta Sans',sans-serif", cursor: 'pointer' }}>
              Send
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Messages;
