import React from 'react';

const S = {
  page: { padding: '32px 24px 64px', maxWidth: '1180px', margin: '0 auto' },
  heroDark: { background: '#1d2d2a', borderRadius: '24px', padding: '44px 52px', marginBottom: '28px' },
  eyebrow: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', display: 'block' },
  h1: { fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '52px', lineHeight: '1.0', color: 'white', marginBottom: '8px' },
  sub: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '15px', lineHeight: '1.65', color: 'rgba(255,255,255,0.5)' },
  card: { background: 'white', borderRadius: '18px', padding: '28px 32px', boxShadow: '0 2px 16px rgba(0,0,0,0.04)' },
  tealEyebrow: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#0f766e', marginBottom: '12px', display: 'block' },
  h2: { fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '32px', color: '#1a1f1d', marginBottom: '24px' },
  bodyMuted: { fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px', color: '#6b7280', lineHeight: '1.65' },
};

const notifs = [
  { msg: '"Need help" was marked as solved', meta: 'Status • Just now', read: false },
  { msg: 'Ayesha Khan offered help on "Need help"', meta: 'Match • Just now', read: false },
  { msg: 'Your request "Need help" is now live in the community feed', meta: 'Request • Just now', read: false },
  { msg: '"Need help making my portfolio responsive before demo day" was marked as solved', meta: 'Status • Just now', read: false },
  { msg: '"Need help making my portfolio responsive before demo day" was marked as solved', meta: 'Status • Just now', read: false },
  { msg: '"Need help making my portfolio responsive before demo day" was marked as solved', meta: 'Status • Just now', read: false },
  { msg: 'New helper matched to your responsive portfolio request', meta: 'Match • 12 min ago', read: false },
  { msg: 'Your trust score increased after a solved request', meta: 'Reputation • 1 hr ago', read: false },
  { msg: 'AI Center detected rising demand for interview prep', meta: 'Insight • Today', read: true },
];

const Notifications = () => {
  return (
    <div style={S.page}>
      {/* Dark hero */}
      <div style={S.heroDark}>
        <span style={S.eyebrow}>NOTIFICATIONS</span>
        <h1 style={S.h1}>Stay updated on requests, helpers, and trust signals.</h1>
      </div>

      {/* Feed Card */}
      <div style={S.card}>
        <span style={S.tealEyebrow}>LIVE UPDATES</span>
        <h2 style={S.h2}>Notification feed</h2>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {notifs.map((n, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', padding: '18px 0', borderBottom: i < notifs.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
              <div>
                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '600', fontSize: '14px', color: '#1a1f1d', marginBottom: '4px' }}>{n.msg}</p>
                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', color: '#9ca3af' }}>{n.meta}</p>
              </div>
              <span style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontWeight: '600',
                fontSize: '12px',
                padding: '5px 12px',
                borderRadius: '8px',
                background: n.read ? '#f3f4f6' : 'white',
                color: n.read ? '#9ca3af' : '#374151',
                border: n.read ? 'none' : '1px solid #e5e7eb',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}>
                {n.read ? 'Read' : 'Unread'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
