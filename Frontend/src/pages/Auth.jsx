import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState('Ayesha Khan');
  const [role, setRole] = useState('Both');

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('helphub_user', user);
    localStorage.setItem('helphub_role', role);
    navigate('/dashboard');
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', width: '100%', maxWidth: '900px' }}>

        {/* Left - Dark panel */}
        <div style={{
          background: '#1d2d2a',
          borderRadius: '28px',
          padding: '48px 44px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '24px' }}>
            COMMUNITY ACCESS
          </p>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '44px', lineHeight: '1.05', color: 'white', marginBottom: '24px' }}>
            Enter the support network.
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '15px', lineHeight: '1.7', color: 'rgba(255,255,255,0.55)', marginBottom: '32px' }}>
            Choose a demo identity, set your role, and jump into a multi-page product flow designed for asking, offering, and tracking help with a premium interface.
          </p>
          <ul style={{ listStyle: 'disc', paddingLeft: '18px', color: 'rgba(255,255,255,0.55)', lineHeight: '2', fontSize: '14px', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
            <li>Role-based entry for Need Help, Can Help, or Both</li>
            <li>Direct path into dashboard, requests, AI Center, and community feed</li>
            <li>Persistent demo session powered by LocalStorage</li>
          </ul>
        </div>

        {/* Right - Form panel */}
        <div style={{
          background: 'white',
          borderRadius: '28px',
          padding: '48px 44px',
          boxShadow: '0 4px 40px rgba(0,0,0,0.06)',
        }}>
          <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#0f766e', marginBottom: '16px' }}>
            LOGIN / SIGNUP
          </p>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: '800', fontSize: '32px', color: '#1a1f1d', marginBottom: '36px', lineHeight: '1.15' }}>
            Authenticate your community profile
          </h2>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Select demo user</label>
              <div style={{ position: 'relative' }}>
                <select
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  style={{ width: '100%', padding: '14px 16px', border: '1px solid #e5e7eb', borderRadius: '12px', fontSize: '15px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '500', color: '#1a1f1d', appearance: 'none', outline: 'none', background: 'white' }}
                >
                  <option>Ayesha Khan</option>
                  <option>Hassan Ali</option>
                  <option>Sara Noor</option>
                </select>
                <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }}>▾</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Role selection</label>
              <div style={{ position: 'relative' }}>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  style={{ width: '100%', padding: '14px 16px', border: '1px solid #e5e7eb', borderRadius: '12px', fontSize: '15px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '500', color: '#1a1f1d', appearance: 'none', outline: 'none', background: 'white' }}
                >
                  <option>Both</option>
                  <option>Need Help</option>
                  <option>Can Help</option>
                </select>
                <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }}>▾</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Email</label>
                <input
                  type="email"
                  defaultValue="community@helphub.ai"
                  readOnly
                  style={{ padding: '14px 16px', border: '1px solid #e5e7eb', borderRadius: '12px', fontSize: '14px', fontFamily: "'Plus Jakarta Sans',sans-serif", color: '#6b7280', outline: 'none', background: 'white' }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Password</label>
                <input
                  type="password"
                  defaultValue="demo1234"
                  readOnly
                  style={{ padding: '14px 16px', border: '1px solid #e5e7eb', borderRadius: '12px', fontSize: '14px', fontFamily: "'Plus Jakarta Sans',sans-serif", color: '#6b7280', outline: 'none', background: 'white' }}
                />
              </div>
            </div>

            <button
              type="submit"
              style={{ marginTop: '8px', padding: '16px', background: '#0f766e', color: 'white', border: 'none', borderRadius: '12px', fontSize: '16px', fontWeight: '700', fontFamily: "'Plus Jakarta Sans',sans-serif", cursor: 'pointer' }}
            >
              Continue to dashboard
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Auth;
