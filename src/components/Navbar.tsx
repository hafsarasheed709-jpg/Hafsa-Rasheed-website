import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#simulator', label: 'ML Simulator' },
    { href: '#projects', label: 'Projects' },
    { href: '#class-reports', label: 'Class Reports' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs'
          : 'bg-[#0B1736] text-white border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#hero"
          className={`text-lg font-bold tracking-tight whitespace-nowrap shrink-0 transition-colors ${
            scrolled ? 'text-[#0B1736]' : 'text-white'
          }`}
        >
          Hafsa Rasheed
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden md:flex items-center gap-7 text-sm font-medium ${
            scrolled ? 'text-slate-600' : 'text-slate-300'
          }`}
        >
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent transition-colors ${
                scrolled
                  ? 'hover:text-[#0B1736] hover:border-[#2563EB]'
                  : 'hover:text-white hover:border-[#38BDF8]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              scrolled
                ? 'bg-[#0B1736] text-white hover:bg-[#162957]'
                : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
            }`}
          >
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`md:hidden p-2 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center ${
              scrolled
                ? 'text-[#0B1736] hover:bg-slate-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-6 py-4 space-y-2 ${
            scrolled
              ? 'bg-white border-slate-200 text-[#0B1736]'
              : 'bg-[#0B1736] border-white/10 text-white'
          }`}
        >
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm font-medium hover:text-[#38BDF8] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 text-sm font-semibold text-[#38BDF8]"
          >
            Contact Me
          </a>
        </div>
      )}
    </header>
  );
}
