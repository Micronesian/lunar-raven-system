import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const footerLinks = [
  { label: 'Courses', route: '/#courses' },
  { label: 'Contact', route: '/#contact' },
  { label: 'Student Login', route: '/login' },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full border-t"
      style={{
        fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
        borderColor: '#e5e3df',
        backgroundColor: '#ffffff',
      }}
    >
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex flex-col gap-2">
            <span
              className="text-lg font-semibold tracking-tight"
              style={{ color: '#1a1a1a' }}
            >
              College Portal
            </span>
            <p
              className="text-sm leading-relaxed"
              style={{ color: '#5d5b54' }}
            >
              Empowering students with seamless access to academics, fees, and campus life.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.route}
                to={link.route}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: '#5d5b54' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#1a1a1a')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#5d5b54')}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom row */}
        <div
          className="mt-8 flex flex-col items-start justify-between gap-4 border-t pt-6 md:flex-row md:items-center"
          style={{ borderColor: '#e5e3df' }}
        >
          <p
            className="text-xs"
            style={{ color: '#bbb8b1' }}
          >
            &copy; {new Date().getFullYear()} College Portal. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span
              className="cursor-pointer text-xs transition-colors duration-200"
              style={{ color: '#bbb8b1' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#5d5b54')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#bbb8b1')}
            >
              Privacy Policy
            </span>
            <span
              className="cursor-pointer text-xs transition-colors duration-200"
              style={{ color: '#bbb8b1' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#5d5b54')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#bbb8b1')}
            >
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
