import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const NAV_LINKS = [
  { to: '/practice-areas', label: 'التخصصات' },
  { to: '/فريق', label: 'الفريق' },
  { to: '/مشاورات', label: 'الاستشارات' },
  { to: '/insights', label: 'المقالات' },
  { to: '/contact', label: 'تواصل معنا' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E5E0D8]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-[22px] sm:text-[24px] font-bold text-[#1B3022] whitespace-nowrap shrink-0 hover:text-[#132319] transition-colors"
        >
          {siteConfig.shortName}
        </Link>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#5A564E]"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-200 ${
                  isActive
                    ? 'text-[#1B3022] border-[#1B3022]'
                    : 'border-transparent hover:text-[#1C1C1C] hover:border-[#9A6B4C]/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/book"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium text-[#FAF9F6] bg-[#1B3022] hover:bg-[#132319] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            احجز استشارة
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1B3022] border border-[#E5E0D8] hover:bg-[#F3F0EA] transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5 stroke-[1.5]" /> : <Menu className="w-5 h-5 stroke-[1.5]" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E0D8] bg-[#FAF9F6]">
          <nav
            aria-label="قائمة الجوال"
            className="px-5 py-4 flex flex-col divide-y divide-[#E5E0D8]"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-3.5 text-[15px] font-medium transition-colors flex items-center justify-between ${
                    isActive ? 'text-[#1B3022]' : 'text-[#5A564E] hover:text-[#1C1C1C]'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
            <div className="pt-4 pb-2">
              <Link
                to="/book"
                className="w-full inline-flex items-center justify-center px-5 py-3 text-[14px] font-medium text-[#FAF9F6] bg-[#1B3022] hover:bg-[#132319] transition-colors"
              >
                احجز استشارة
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
