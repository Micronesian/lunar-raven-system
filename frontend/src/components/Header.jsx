import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, LogOut, User, GraduationCap } from 'lucide-react';

const colors = {
  primary: '#5645d4',
  primaryPressed: '#4534b3',
  primaryDeep: '#3a2a99',
  onPrimary: '#ffffff',
  brandNavy: '#0a1530',
  ink: '#1a1a1a',
  charcoal: '#37352f',
  slate: '#5d5b54',
  steel: '#787671',
  stone: '#a4a097',
  muted: '#bbb8b1',
  canvas: '#ffffff',
  surface: '#f6f5f4',
  hairline: '#e5e3df',
  hairlineStrong: '#c8c4be',
  linkBlue: '#0075de',
};

const navLinks = [
  { label: 'Home', route: '/' },
  { label: 'Courses', route: '/#courses' },
  { label: 'Features', route: '/#features' },
  { label: 'Contact', route: '/#contact' },
  { label: 'Student Login', route: '/login' },
];

const primaryCta = { label: 'Get Started', target_route: '/login' };

export default function Header({ isAuthenticated, studentName, photoUrl }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function onClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const isActive = (route) => {
    if (route.startsWith('/#')) {
      return location.pathname === '/' && location.hash === route.slice(1);
    }
    return location.pathname === route;
  };

  const handleNavClick = (route) => {
    if (route.startsWith('/#')) {
      const hash = route.slice(2);
      if (location.pathname === '/') {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    } else {
      navigate(route);
    }
    setMobileOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setProfileOpen(false);
    navigate('/');
    window.location.reload();
  };

  const initials = (name) => {
    if (!name) return 'ST';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="sticky top-0 z-50"
      style={{
        backgroundColor: scrolled ? colors.canvas : colors.canvas,
        borderBottom: `1px solid ${scrolled ? colors.hairline : 'transparent'}`,
        boxShadow: scrolled ? '0 1px 3px rgba(0,0,0,0.06)' : 'none',
        transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
      }}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-3 md:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          style={{
            borderRadius: 8,
            focusVisibleRingColor: colors.primary,
          }}
        >
          <div
            className="flex h-9 w-9 items-center justify-center"
            style={{
              backgroundColor: colors.primary,
              borderRadius: 10,
            }}
          >
            <GraduationCap size={20} color={colors.onPrimary} strokeWidth={2} />
          </div>
          <span
            className="text-lg font-semibold tracking-tight"
            style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: colors.ink }}
          >
            EduPortal
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.route + link.label}
              onClick={() => handleNavClick(link.route)}
              className="relative px-3 py-2 text-sm font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-offset-1"
              style={{
                fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                color: isActive(link.route) ? colors.primaryDeep : colors.charcoal,
                borderRadius: 6,
                focusVisibleRingColor: colors.primary,
              }}
              onMouseEnter={(e) => {
                if (!isActive(link.route)) e.currentTarget.style.color = colors.ink;
              }}
              onMouseLeave={(e) => {
                if (!isActive(link.route)) e.currentTarget.style.color = colors.charcoal;
              }}
            >
              {link.label}
              {isActive(link.route) && (
                <motion.div
                  layoutId="header-active-pill"
                  className="absolute inset-0 -z-10"
                  style={{
                    backgroundColor: 'rgba(86,69,212,0.08)',
                    borderRadius: 6,
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Right side: CTA or Profile */}
        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen((v) => !v)}
                className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-offset-1"
                style={{
                  focusVisibleRingColor: colors.primary,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = colors.surface;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt=""
                    className="h-8 w-8 object-cover"
                    style={{ borderRadius: 9999 }}
                  />
                ) : (
                  <div
                    className="flex h-8 w-8 items-center justify-center text-xs font-semibold"
                    style={{
                      backgroundColor: 'rgba(86,69,212,0.12)',
                      color: colors.primaryDeep,
                      borderRadius: 9999,
                      fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                    }}
                  >
                    {initials(studentName)}
                  </div>
                )}
                <span
                  className="max-w-[140px] truncate text-sm font-medium"
                  style={{
                    fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                    color: colors.charcoal,
                  }}
                >
                  {studentName || 'Student'}
                </span>
                <ChevronDown
                  size={14}
                  style={{
                    color: colors.stone,
                    transform: profileOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute right-0 top-full mt-2 min-w-[200px] overflow-hidden"
                    style={{
                      backgroundColor: colors.canvas,
                      border: `1px solid ${colors.hairline}`,
                      borderRadius: 12,
                      boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                    }}
                  >
                    <div className="px-3 py-2.5">
                      <p
                        className="text-sm font-semibold"
                        style={{
                          fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                          color: colors.ink,
                        }}
                      >
                        {studentName || 'Student'}
                      </p>
                      <p
                        className="mt-0.5 text-xs"
                        style={{
                          fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                          color: colors.stone,
                        }}
                      >
                        Signed in
                      </p>
                    </div>
                    <div style={{ height: 1, backgroundColor: colors.hairline }} />
                    <button
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('/profile');
                      }}
                      className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm outline-none transition-colors duration-150 focus-visible:bg-gray-50"
                      style={{
                        fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                        color: colors.charcoal,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = colors.surface;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      <User size={15} style={{ color: colors.stone }} />
                      Profile
                    </button>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm outline-none transition-colors duration-150"
                      style={{
                        fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                        color: colors.charcoal,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = colors.surface;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      <LogOut size={15} style={{ color: colors.stone }} />
                      Log out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              to={primaryCta.target_route}
              className="inline-flex items-center justify-center text-sm font-medium outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-95"
              style={{
                fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                backgroundColor: colors.primary,
                color: colors.onPrimary,
                borderRadius: 8,
                padding: '10px 18px',
                focusVisibleRingColor: colors.primary,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.primaryPressed;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = colors.primary;
              }}
            >
              {primaryCta.label}
            </Link>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-offset-1 md:hidden"
          style={{ focusVisibleRingColor: colors.primary }}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X size={22} style={{ color: colors.charcoal }} />
          ) : (
            <Menu size={22} style={{ color: colors.charcoal }} />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden md:hidden"
            style={{
              borderTop: `1px solid ${colors.hairline}`,
              backgroundColor: colors.canvas,
            }}
          >
            <div className="mx-auto max-w-[1200px] px-5 pb-5 pt-2">
              <nav className="flex flex-col gap-0.5">
                {navLinks.map((link) => (
                  <button
                    key={link.route + link.label}
                    onClick={() => handleNavClick(link.route)}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium outline-none transition-colors duration-150"
                    style={{
                      fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                      color: isActive(link.route) ? colors.primaryDeep : colors.charcoal,
                      backgroundColor: isActive(link.route) ? 'rgba(86,69,212,0.06)' : 'transparent',
                    }}
                  >
                    {link.label}
                    {isActive(link.route) && (
                      <div
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: colors.primary }}
                      />
                    )}
                  </button>
                ))}
              </nav>

              <div className="mt-3" style={{ height: 1, backgroundColor: colors.hairline }} />

              <div className="mt-3">
                {isAuthenticated ? (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3 px-1 py-1">
                      {photoUrl ? (
                        <img
                          src={photoUrl}
                          alt=""
                          className="h-9 w-9 object-cover"
                          style={{ borderRadius: 9999 }}
                        />
                      ) : (
                        <div
                          className="flex h-9 w-9 items-center justify-center text-xs font-semibold"
                          style={{
                            backgroundColor: 'rgba(86,69,212,0.12)',
                            color: colors.primaryDeep,
                            borderRadius: 9999,
                            fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                          }}
                        >
                          {initials(studentName)}
                        </div>
                      )}
                      <div>
                        <p
                          className="text-sm font-semibold"
                          style={{
                            fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                            color: colors.ink,
                          }}
                        >
                          {studentName || 'Student'}
                        </p>
                        <p
                          className="text-xs"
                          style={{
                            fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                            color: colors.stone,
                          }}
                        >
                          Signed in
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        navigate('/profile');
                      }}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium outline-none"
                      style={{
                        fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                        color: colors.charcoal,
                      }}
                    >
                      <User size={16} style={{ color: colors.stone }} />
                      Profile
                    </button>
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        handleLogout();
                      }}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium outline-none"
                      style={{
                        fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                        color: colors.charcoal,
                      }}
                    >
                      <LogOut size={16} style={{ color: colors.stone }} />
                      Log out
                    </button>
                  </div>
                ) : (
                  <Link
                    to={primaryCta.target_route}
                    onClick={() => setMobileOpen(false)}
                    className="mt-1 inline-flex w-full items-center justify-center text-sm font-medium outline-none transition-all duration-200 active:scale-95"
                    style={{
                      fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                      backgroundColor: colors.primary,
                      color: colors.onPrimary,
                      borderRadius: 8,
                      padding: '10px 18px',
                    }}
                  >
                    {primaryCta.label}
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
