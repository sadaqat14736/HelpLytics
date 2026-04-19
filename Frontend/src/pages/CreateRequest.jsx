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
  input: { width: '100%', padding: '12px 14px', border: '1px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', fontFamily: "'Plus Jakarta Sans',sans-serif", color: '#1a1f1d', outline: 'none', background: 'white', boxSizing: 'border-box' },
};

const CreateRequest = () => {
  return (
    <div style={S.page}>
      {/* Dark Hero */}
      <div style={S.heroDark}>
        <span style={S.eyebrow}>CREATE REQUEST</span>
        <h1 style={S.h1}>Turn a rough problem into a clear help request.</h1>
        <p style={S.sub}>Use built-in AI suggestions for category, urgency, tags, and a stronger description rewrite.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: '24px' }}>

        {/* Left - Form */}
        <div style={S.card}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <label style={S.label}>Title</label>
              <input placeholder="Need review on my JavaScript quiz app before submission" style={S.input} />
            </div>
            <div>
              <label style={S.label}>Description</label>
              <textarea placeholder="Explain the challenge, your current progress, deadline, and what kind of help would be useful." style={{ ...S.input, minHeight: '130px', resize: 'vertical' }}></textarea>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={S.label}>Tags</label>
                <input placeholder="JavaScript, Debugging, Review" style={S.input} />
              </div>
              <div>
                <label style={S.label}>Category</label>
                <div style={{ position: 'relative' }}>
                  <select style={{ ...S.input, appearance: 'none', cursor: 'pointer' }}>
                    <option>Web Development</option>
                    <option>Design</option>
                    <option>Career</option>
                  </select>
                  <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }}>▾</span>
                </div>
              </div>
            </div>
            <div>
              <label style={S.label}>Urgency</label>
              <div style={{ position: 'relative', width: '50%' }}>
                <select style={{ ...S.input, appearance: 'none', cursor: 'pointer' }}>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
                <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }}>▾</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              <button type="button" style={{ padding: '13px 22px', background: 'white', border: '1px solid #e5e7eb', borderRadius: '12px', fontSize: '14px', fontWeight: '600', fontFamily: "'Plus Jakarta Sans',sans-serif", color: '#1a1f1d', cursor: 'pointer' }}>
                Apply AI suggestions
              </button>
              <button type="button" style={{ padding: '13px 22px', background: '#0f766e', color: 'white', border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: '700', fontFamily: "'Plus Jakarta Sans',sans-serif", cursor: 'pointer' }}>
                Publish request
              </button>
            </div>
          </form>
        </div>

        {/* Right - AI Assistant */}
        <div style={S.card}>
          <span style={S.tealEyebrow}>AI ASSISTANT</span>
          <h2 style={S.h2}>Smart request guidance</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {[
              { label: 'Suggested category', value: 'Community' },
              { label: 'Detected urgency', value: 'Low' },
              { label: 'Suggested tags', value: 'Add more detail for smarter tags' },
              { label: 'Rewrite suggestion', value: 'Start describing the challenge to generate a stronger version.' },
            ].map((row, i, arr) => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '16px 0', borderBottom: i < arr.length - 1 ? '1px solid #f3f4f6' : 'none', gap: '16px' }}>
                <span style={S.bodyMuted}>{row.label}</span>
                <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '700', fontSize: '14px', color: '#1a1f1d', textAlign: 'right', maxWidth: '55%' }}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default CreateRequest;
