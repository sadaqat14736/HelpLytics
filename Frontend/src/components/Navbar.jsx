import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const ALL_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/dashboard', label: 'AI Center' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/create-request', label: 'Create Request' },
  { to: '/messages', label: 'Messages' },
  { to: '/notifications', label: 'Notifications' },
  { to: '/profile', label: 'Profile' },
];

// Pages that show the landing right-slot (Live signal + Join button)
const LANDING_PAGES = ['/', '/auth'];

const Navbar = () => {
  const { pathname } = useLocation();
  const isLanding = LANDING_PAGES.includes(pathname);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        height: '58px',
        background: 'rgba(247,240,230,0.93)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderBottom: '1px solid rgba(26,31,29,0.07)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          height: '100%',
          gap: '12px',
        }}
      >
        {/* ── Brand ── */}
        <Link
          to="/"
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '9px',
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: '#0f766e',
              color: '#fff',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: '16px',
              lineHeight: 1,
              flexShrink: 0,
            }}
          >
            H
          </span>
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: '15px',
              color: '#1a1f1d',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            HelpHub AI
          </span>
        </Link>

        {/* ── All page nav links ── */}
        <nav
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '2px',
            flex: 1,
            justifyContent: 'center',
            flexWrap: 'nowrap',
            overflow: 'hidden',
          }}
        >
          {ALL_LINKS.map((link) => {
            // Exact match for '/', prefix match for others
            const isActive =
              link.to === '/'
                ? pathname === '/'
                : pathname === link.to;

            return (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  display: 'inline-block',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '13px',
                  lineHeight: 1,
                  color: isActive ? '#ffffff' : '#6b7280',
                  textDecoration: 'none',
                  padding: '6px 11px',
                  borderRadius: '7px',
                  background: isActive ? '#0f766e' : 'transparent',
                  whiteSpace: 'nowrap',
                  transition: 'background 0.15s, color 0.15s',
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* ── Right slot ── */}
        {isLanding ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: '8px',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: '6px',
                padding: '5px 11px',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.65)',
                border: '1px solid rgba(26,31,29,0.07)',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: '#10b981',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: '11px',
                  color: '#374151',
                  whiteSpace: 'nowrap',
                }}
              >
                Live community signals
              </span>
            </div>
            <Link
              to="/auth"
              style={{
                display: 'inline-block',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '13px',
                color: '#fff',
                textDecoration: 'none',
                padding: '7px 16px',
                borderRadius: '999px',
                background: '#0f766e',
                whiteSpace: 'nowrap',
              }}
            >
              Join the platform
            </Link>
          </div>
        ) : (
          <Link
            to="/auth"
            style={{
              display: 'inline-block',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: '13px',
              color: '#0f766e',
              textDecoration: 'none',
              padding: '7px 16px',
              borderRadius: '999px',
              background: 'rgba(15,118,110,0.08)',
              border: '1px solid rgba(15,118,110,0.15)',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            + Auth
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;
