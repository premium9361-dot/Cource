import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BarChart2,
  BookOpen,
  ClipboardList,
  Home,
  LogOut,
  Menu,
  User,
  Users,
  X,
} from 'lucide-react';
import { BRAND_INFO } from '../config/siteData';
import { usePlatform } from '../context/PlatformContext';

const NAV_ITEMS = [
  { label: 'হোম', to: '/', Icon: Home },
  { label: 'কোর্স', to: '/courses', Icon: BookOpen },
  { label: 'ইনস্ট্রাক্টর', to: '/instructors', Icon: Users },
  { label: 'পরীক্ষা', to: '/exams', Icon: ClipboardList },
  { label: 'রেজাল্ট', to: '/results', Icon: BarChart2 },
] as const;

export function Navbar({ introPhase = 'done' }: { introPhase?: 'holding' | 'flying' | 'done' }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, openAuthModal, logoutDemoUser } = usePlatform();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleEnrollClick = () => {
    setMobileOpen(false);
    navigate('/courses');
  };

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 top-3 z-50 px-3 transition-opacity duration-500 sm:top-4 sm:px-6 ${
        introPhase === 'holding' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <header
        className={`pointer-events-auto mx-auto max-w-[1280px] border transition-all duration-300 ${
          mobileOpen ? 'rounded-3xl' : 'rounded-full'
        } ${
          scrolled
            ? 'border-white/80 bg-gradient-to-r from-[#CFE2FF]/90 via-[#EAF3FF]/92 to-[#CBE0FF]/88 shadow-[0_14px_34px_-8px_rgba(3,28,96,0.32),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-xl'
            : 'border-white/70 bg-gradient-to-r from-[#C8DEFF]/78 via-[#E4EFFF]/82 to-[#C2DAFF]/78 shadow-[0_12px_32px_-8px_rgba(3,28,96,0.28),inset_0_1px_1px_rgba(255,255,255,0.85)] backdrop-blur-xl'
        }`}
      >
        <div className="flex h-[58px] items-center justify-between gap-3 px-4 sm:h-[64px] sm:px-6">
          {/* Far Left: Logo + Stacked Wordmark */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-full pr-1 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5BFF]"
            aria-label="Shopon's Classroom হোম"
          >
            <img
              data-header-logo
              src={BRAND_INFO.logoUrl}
              alt="Shopon's Classroom Logo"
              className={`h-9 w-auto object-contain drop-shadow-[0_2px_4px_rgba(8,46,144,0.5)] transition-all duration-200 group-hover:scale-105 sm:h-10 ${
                introPhase === 'done' ? 'opacity-100' : 'opacity-0'
              }`}
              referrerPolicy="no-referrer"
            />
            <span className="flex flex-col leading-[1.03] text-left">
              <span className="font-english-hero text-[15px] font-extrabold tracking-tight text-[#082E8A] sm:text-[17px]">
                Shopon’s
              </span>
              <span className="font-english-hero text-[13px] font-bold tracking-tight text-[#0C52D4] sm:text-[15px]">
                Classroom
              </span>
            </span>
          </Link>

          {/* Center: 5 Primary Navigation Items with Icons & Vertical Dividers */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {NAV_ITEMS.map((item, idx) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              const Icon = item.Icon;

              return (
                <div key={item.to} className="flex items-center">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-1.5 h-4 w-px bg-[#0B2D7A]/18"
                    />
                  )}
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[14px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5BFF] ${
                      isActive
                        ? 'text-white'
                        : 'text-[#0A2052] hover:text-[#0A5BFF]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="liquid-nav-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-white/45 bg-gradient-to-r from-[#0A5BFF] to-[#1D8DFF] shadow-[0_0_16px_rgba(14,118,255,0.58),inset_0_1px_0_rgba(255,255,255,0.45)]"
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-4 w-4 ${
                        isActive ? 'text-white' : 'text-[#0E3F9E]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="relative z-10">{item.label}</span>
                  </NavLink>
                </div>
              );
            })}
          </nav>

          {/* Far Right: Login + Enroll Actions */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            {user ? (
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#0A2562] whitespace-nowrap">
                  <User className="h-3.5 w-3.5 text-[#0A5BFF]" aria-hidden="true" />
                  <span className="max-w-[100px] truncate">{user.name}</span>
                </span>
                <button
                  type="button"
                  onClick={logoutDemoUser}
                  aria-label="লগআউট"
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#2B76FF]/75 bg-white/50 px-3.5 text-xs font-semibold text-[#0B348A] transition-all hover:bg-white/80 active:scale-95 whitespace-nowrap"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  লগআউট
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#2B76FF]/75 bg-white/45 px-4 text-[13px] font-semibold text-[#0B348A] transition-all duration-150 hover:bg-white/80 active:scale-[0.97] whitespace-nowrap shrink-0"
              >
                <User className="h-3.5 w-3.5 text-[#0F62FF]" aria-hidden="true" />
                <span>লগইন</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleEnrollClick}
              className="group inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/35 bg-gradient-to-r from-[#0A5BFF] to-[#1B84FF] px-4 text-[13px] font-semibold text-white shadow-[0_6px_18px_rgba(10,91,255,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.97] whitespace-nowrap shrink-0"
            >
              <span>এনরোল করুন</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Mobile & Tablet Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#2B76FF]/45 bg-white/50 text-[#0A2562] transition-colors hover:bg-white/80 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Glass Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-[#0B2D7A]/10 px-4 pb-4 pt-2 lg:hidden"
            >
              <div className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.Icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex h-11 items-center gap-2.5 rounded-xl px-3.5 text-sm font-semibold transition-colors ${
                          isActive
                            ? 'bg-gradient-to-r from-[#0A5BFF] to-[#1D8DFF] text-white shadow-sm'
                            : 'text-[#0A2052] hover:bg-white/60'
                        }`
                      }
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#0B2D7A]/10 pt-3">
                {user ? (
                  <button
                    type="button"
                    onClick={logoutDemoUser}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#2B76FF]/65 bg-white/60 px-3 text-xs font-semibold text-[#0B348A]"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    লগআউট
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openAuthModal('login');
                    }}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#2B76FF]/65 bg-white/60 px-3 text-xs font-semibold text-[#0B348A]"
                  >
                    <User className="h-4 w-4" aria-hidden="true" />
                    লগইন
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleEnrollClick}
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#0A5BFF] to-[#1B84FF] px-3 text-xs font-semibold text-white shadow-md"
                >
                  <span>এনরোল করুন</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
