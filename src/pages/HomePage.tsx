import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  FlaskConical,
  GraduationCap,
  Landmark,
  Laptop,
  Layers,
  Play,
  Sparkles,
  Star,
  Target,
  Users,
} from 'lucide-react';
import {
  BRAND_INFO,
  COURSE_CATEGORIES,
  COURSES,
  INSTRUCTORS,
  TESTIMONIALS,
  WHY_CHOOSE_US,
  type CourseCategoryItem,
} from '../config/siteData';
import { CourseCard } from '../components/CourseCard';
import { toBanglaDigits } from '../utils/edtechLogic';

function CategoryIcon({ iconKey }: { iconKey: CourseCategoryItem['iconKey'] }) {
  const baseClass =
    'h-7 w-7 text-[#0D5CF2] transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5';
  switch (iconKey) {
    case 'academic':
      return <GraduationCap className={baseClass} aria-hidden="true" />;
    case 'admission':
      return <Landmark className={baseClass} aria-hidden="true" />;
    case 'math':
      return <Calculator className={baseClass} aria-hidden="true" />;
    case 'science':
      return <FlaskConical className={baseClass} aria-hidden="true" />;
    case 'tech':
      return <Laptop className={baseClass} aria-hidden="true" />;
  }
}

function WhyIcon({ iconKey }: { iconKey: 'layers' | 'target' | 'users' | 'sparkles' }) {
  const cls = 'h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6';
  switch (iconKey) {
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'target':
      return <Target className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export function HomePage({ introPhase = 'done' }: { introPhase?: 'holding' | 'flying' | 'done' }) {
  useEffect(() => {
    document.title = "Shopon's Classroom — অনলাইন লার্নিং প্ল্যাটফর্ম";
  }, []);

  const heroVisible = introPhase !== 'holding';

  const rowOneReviews = [...TESTIMONIALS, ...TESTIMONIALS];
  const rowTwoReviews = [...TESTIMONIALS.slice().reverse(), ...TESTIMONIALS.slice().reverse()];

  return (
    <div>
      {/* 1. REFERENCE-ACCURATE ACADEMIC BLUE HERO + CUSTOM BACKDROP + TEAM + WAVE + CATEGORY BAR */}
      <section className="relative overflow-hidden bg-[#F8FAFC]">
        {/* Hero Canvas with User-Supplied Academic Backdrop */}
        <div className="relative overflow-hidden bg-[#02124D] text-white lg:min-h-[700px] xl:h-[804px]">
          {/* Primary Hero Background Image (Desktop: exact 1376:768 ratio anchored at bottom; Mobile: cover) */}
          <img
            src={BRAND_INFO.heroBackgroundUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 hidden aspect-[1376/768] h-auto min-h-full w-auto min-w-full max-w-none -translate-x-1/2 select-none lg:block"
          />
          <img
            src={BRAND_INFO.heroBackgroundUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[74%_bottom] select-none lg:hidden"
          />

          {/* Subtle Mobile Top Contrast Scrim (Desktop left side of image is already deep navy) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#02124D]/55 via-[#02124D]/20 to-transparent lg:hidden"
          />

          {/* Upper-Right Tilted Blue 3D Graduation Cap Decoration (Continuous Floating Loop) */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 240 170"
            initial={{ opacity: 0, scale: 0.85, y: -16, rotate: -18 }}
            animate={
              heroVisible
                ? {
                    opacity: 0.94,
                    scale: [1, 1.035, 0.99, 1.02, 1],
                    y: [0, -11, 2, -6, 0],
                    rotate: [-12, -7, -14, -9, -12],
                  }
                : { opacity: 0, scale: 0.85, y: -16, rotate: -18 }
            }
            transition={{
              opacity: { duration: 0.6, delay: 0.15 },
              scale: { duration: 5.4, repeat: Infinity, ease: 'easeInOut' },
              y: { duration: 5.4, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 5.4, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="pointer-events-none absolute right-2 top-[13%] z-10 h-32 w-44 blur-[0.3px] sm:h-40 sm:w-56 lg:right-[2%] lg:top-[13%] lg:h-44 lg:w-60"
          >
            <defs>
              <linearGradient id="hero-cap-top" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#329CFF" />
                <stop offset="100%" stopColor="#0948CE" />
              </linearGradient>
              <linearGradient id="hero-cap-base" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1A70F0" />
                <stop offset="100%" stopColor="#07319E" />
              </linearGradient>
            </defs>
            <path
              d="M120 18L16 62l104 44 104-44L120 18z"
              fill="url(#hero-cap-top)"
            />
            <path
              d="M64 82v34c0 16 25 28 56 28s56-12 56-28V82l-56 24-56-24z"
              fill="url(#hero-cap-base)"
            />
            <motion.g
              style={{ transformOrigin: '196px 74px' }}
              animate={{ rotate: [-6, 9, -4, 7, -6] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M196 74v44"
                stroke="#2D8CFF"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="196" cy="122" r="6" fill="#2D8CFF" />
              <path d="M191 124h10l3 18h-16l3-18z" fill="#1C68DE" />
            </motion.g>
          </motion.svg>

          {/* Dotted Curved Flight Path with Loop-de-Loop + Animated Looping White Paper Airplane */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 430 175"
            initial={{ opacity: 0 }}
            animate={{ opacity: heroVisible ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="pointer-events-none absolute left-[52%] top-[16%] z-10 hidden w-[320px] overflow-visible lg:block xl:left-[53%] xl:top-[16.5%] xl:w-[360px]"
            fill="none"
          >
            <defs>
              <linearGradient id="flight-path-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.96" />
              </linearGradient>
            </defs>
            <path
              d="M18 158 C34 86, 128 34, 212 56 C244 64, 240 94, 216 90 C192 86, 194 52, 232 54 C264 56, 304 46, 336 32"
              stroke="url(#flight-path-grad)"
              strokeWidth="2.1"
              strokeDasharray="4 6"
              strokeLinecap="round"
              className="animate-dash-flow"
            />
            <motion.g
              animate={{
                x: [340, 356, 346, 330, 340],
                y: [12, 1, 15, 22, 12],
                rotate: [-14, -22, -9, -6, -14],
                scale: [1, 1.07, 0.98, 1.03, 1],
              }}
              transition={{
                duration: 4.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <path d="M0 15L42 2L28 29L18 20L0 15Z" fill="#FFFFFF" />
              <path d="M18 20L42 2L14 17L18 20Z" fill="#BBD8FF" />
              <path d="M18 20L21 28L25 23" fill="#8AB9FF" />
            </motion.g>
          </motion.svg>

          {/* Main Hero Container */}
          <div className="relative z-10 mx-auto max-w-[1320px] px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-20 lg:flex lg:h-full lg:flex-col lg:justify-end lg:px-8 lg:pt-28 lg:pb-[210px]">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-4">
              {/* LEFT HERO CONTENT */}
              <div className="relative z-20 pb-2 lg:col-span-5 lg:pb-8">
                {/* Top Small Tagline + Curved Yellow Accent */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2"
                >
                  <span className="font-english-hero text-sm font-semibold italic tracking-wide text-white/95 sm:text-base">
                    Dream Big, Learn Here...
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 88 18"
                    className="mt-2 h-3.5 w-16 text-[#FFD41D] sm:w-20"
                    fill="none"
                  >
                    <path
                      d="M2 15C28 3 60 2 86 11"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </motion.div>

                {/* Main Brand Headline */}
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="font-english-hero mt-1.5 italic font-extrabold leading-[0.9] tracking-[-0.025em]"
                >
                  <span className="block text-[48px] text-white drop-shadow-[0_6px_22px_rgba(2,12,48,0.45)] sm:text-[66px] lg:text-[78px] xl:text-[84px]">
                    Shopon’s
                  </span>
                  <span className="block bg-gradient-to-r from-[#36F3FF] via-[#13D3FF] to-[#00B0FF] bg-clip-text pb-1 text-[48px] text-transparent sm:text-[66px] lg:text-[78px] xl:text-[84px]">
                    Classroom
                  </span>
                </motion.h1>

                {/* Thin Yellow Decorative Curved Underline */}
                <motion.svg
                  aria-hidden="true"
                  initial={{ opacity: 0, scaleX: 0.6 }}
                  animate={heroVisible ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.6 }}
                  transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  viewBox="0 0 360 16"
                  className="-mt-1 h-3.5 w-[250px] origin-left sm:w-[350px] lg:w-[410px]"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="gold-swoosh" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FFD41D" stopOpacity="0.1" />
                      <stop offset="25%" stopColor="#FFD41D" stopOpacity="1" />
                      <stop offset="75%" stopColor="#FFE14D" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FFD41D" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 10C105 3 235 3 356 12C242 9 112 9 4 10Z"
                    fill="url(#gold-swoosh)"
                  />
                </motion.svg>

                {/* Main Bengali Headline */}
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-2 font-sans text-[22px] font-bold leading-snug text-white sm:text-[26px] lg:text-[30px]"
                >
                  স্বপ্নের শিক্ষা, এখন{' '}
                  <span className="text-[#FFD41D]">আরও সহজ!</span>
                </motion.p>

                {/* Supporting Description with Left Cyan-Blue Bar */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-3 flex max-w-md items-stretch gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-[#38BDF8] to-[#2563EB]"
                  />
                  <p className="text-[15px] font-medium leading-relaxed text-[#E5F0FF] sm:text-[17px]">
                    সেরা অনলাইন কোর্সের মাধ্যমে
                    <br />
                    গড়ে উঠুক আগামী দিনের উজ্জ্বল ভবিষ্যৎ।
                  </p>
                </motion.div>

                {/* Two CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.5, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 flex flex-wrap items-center gap-3.5"
                >
                  <Link
                    to="/courses"
                    className="group inline-flex h-11 items-center justify-center gap-2.5 rounded-full border border-[#72D6FF]/85 bg-gradient-to-r from-[#0A62FF] via-[#1484FF] to-[#00A2FF] px-5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(18,144,255,0.68)] transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] sm:h-12 sm:px-6 sm:text-[15px] whitespace-nowrap"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0A62FF] shadow-xs">
                      <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
                    </span>
                    <span>কোর্স দেখুন</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <a
                    href="#why-us"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/65 bg-[#04184B]/55 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:border-white hover:bg-white/15 active:scale-[0.98] sm:h-12 sm:px-6 sm:text-[15px] whitespace-nowrap"
                  >
                    <BookOpen className="h-4 w-4 text-white" aria-hidden="true" />
                    <span>আরও জানুন</span>
                  </a>
                </motion.div>
              </div>

              {/* RIGHT HERO: 7-INSTRUCTOR TEAM INTEGRATED BEHIND THE BACKGROUND WAVE */}
              <motion.div
                initial={{ opacity: 0, y: 26, scale: 0.97 }}
                animate={
                  heroVisible
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 26, scale: 0.97 }
                }
                transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 -mx-2 -mb-16 flex items-end justify-center sm:-mb-20 lg:col-span-7 lg:-ml-24 lg:-mr-8 lg:-mb-[104px] lg:justify-end xl:-ml-32 xl:-mr-10 xl:-mb-[112px]"
              >
                <img
                  src={BRAND_INFO.teamCutoutUrl}
                  alt="Shopon's Classroom শিক্ষকমণ্ডলী"
                  referrerPolicy="no-referrer"
                  className="relative z-10 w-full max-w-[400px] object-contain object-bottom drop-shadow-[0_14px_34px_rgba(2,12,48,0.45)] select-none sm:max-w-[590px] lg:max-w-[850px] xl:max-w-[900px]"
                />
              </motion.div>
            </div>
          </div>

          {/* Desktop Foreground Wave Layer (Exact Wave-Clipped Copy of Hero Backdrop so Teachers Tuck Seamlessly Behind Wave) */}
          <img
            src={BRAND_INFO.heroBackgroundUrl}
            alt=""
            aria-hidden="true"
            style={{
              clipPath:
                'polygon(20% 80.9%, 24.7% 79.8%, 29.7% 78.7%, 34.6% 78.3%, 39.5% 78.6%, 44.5% 79.8%, 49.4% 80.8%, 54.4% 81.7%, 59.3% 82.8%, 64.2% 83.7%, 69.2% 84.1%, 74.1% 83.4%, 79.1% 82.4%, 84% 80.7%, 89% 78.2%, 93.9% 75.2%, 98.8% 72.9%, 100% 72.4%, 100% 100%, 20% 100%)',
            }}
            className="pointer-events-none absolute bottom-0 left-1/2 z-20 hidden aspect-[1376/768] h-auto min-h-full w-auto min-w-full max-w-none -translate-x-1/2 select-none lg:block"
          />

          {/* Mobile Sweeping White Wave Transition */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-20 -mt-10 h-20 w-full overflow-hidden sm:-mt-14 sm:h-24 lg:hidden"
          >
            <svg viewBox="0 0 1440 130" preserveAspectRatio="none" className="h-full w-full">
              <defs>
                <linearGradient id="wave-crest-mobile" x1="0%" y1="0%" x2="75%" y2="0%">
                  <stop offset="0%" stopColor="#1B7BFF" stopOpacity="0.9" />
                  <stop offset="45%" stopColor="#0D5EF8" stopOpacity="0.98" />
                  <stop offset="100%" stopColor="#62AFFF" stopOpacity="0.35" />
                </linearGradient>
              </defs>
              <path
                d="M0,74 C320,38 590,112 940,84 C1170,64 1320,28 1440,10 L1440,130 L0,130 Z"
                fill="rgba(220, 236, 255, 0.34)"
              />
              <path
                d="M0,90 C350,56 650,120 980,90 C1200,70 1340,38 1440,18 L1440,130 L0,130 Z"
                fill="#F8FAFC"
              />
              <path
                d="M0,88 C350,54 650,118 980,88 C1140,73 1260,48 1360,32"
                fill="none"
                stroke="url(#wave-crest-mobile)"
                strokeWidth="4.5"
              />
            </svg>
          </div>
        </div>

        {/* 8. BOTTOM COURSE CATEGORY NAVIGATION BAR */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-30 mx-auto -mt-10 max-w-[1220px] px-4 pb-12 sm:-mt-14 sm:px-6 lg:absolute lg:inset-x-0 lg:bottom-5 lg:mt-0 lg:pb-0"
        >
          <div className="grid grid-cols-2 overflow-hidden rounded-[26px] border border-white bg-white/95 shadow-[0_18px_50px_rgba(12,56,158,0.14)] backdrop-blur-md sm:grid-cols-3 sm:rounded-[38px] lg:grid-cols-5">
            {COURSE_CATEGORIES.map((cat, idx) => (
              <Link
                key={cat.slug}
                to={`/courses?category=${cat.slug}`}
                className={`group flex flex-col items-center justify-center gap-2 px-3 py-4 text-center transition-colors duration-200 hover:bg-[#F1F6FF] sm:gap-2.5 sm:px-4 sm:py-5 ${
                  idx < COURSE_CATEGORIES.length - 1 ? 'lg:border-r lg:border-[#D6E4FF]' : ''
                } ${idx === COURSE_CATEGORIES.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
              >
                <CategoryIcon iconKey={cat.iconKey} />
                <span className="font-sans text-xs font-semibold text-[#091E4E] whitespace-nowrap sm:text-[15px]">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 2. FEATURED COURSES */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0B63F6]">
                জনপ্রিয় কোর্সসমূহ
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">
                আপনার পছন্দের কোর্স বেছে নিন
              </h2>
            </div>
            <Link
              to="/courses"
              className="group inline-flex h-10 items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-[#0B1120] transition-all hover:border-[#0B63F6]/50 hover:text-[#0B63F6] sm:self-auto whitespace-nowrap"
            >
              <span>সব কোর্স দেখুন</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COURSES.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.2) }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY LEARN WITH US */}
      <section id="why-us" className="border-y border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0B63F6]">
              কেন Shopon's Classroom
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">
              সহজ শেখার নির্ভরযোগ্য মাধ্যম
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#0B63F6]/40 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B63F6]/10 text-[#0B63F6] transition-colors group-hover:bg-[#0B63F6] group-hover:text-white">
                  <WhyIcon iconKey={item.iconKey} />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1120]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INSTRUCTOR INTRODUCTION */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0B63F6]">
                আমাদের শিক্ষকবৃন্দ
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">
                অভিজ্ঞ মেন্টর পরিচিতি
              </h2>
            </div>
            <Link
              to="/instructors"
              className="group inline-flex h-10 items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-[#0B1120] transition-colors hover:border-[#0B63F6]/50 hover:text-[#0B63F6] sm:self-auto whitespace-nowrap"
            >
              <span>সকল ইনস্ট্রাক্টর</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INSTRUCTORS.map((inst) => (
              <div
                key={inst.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#0B63F6]/40 hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src={inst.avatarImage}
                    alt={`${inst.name} — ${inst.designation}`}
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      inst.avatarPosition || 'object-top'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold text-[#0B63F6]">{inst.experienceLabel}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0B1120]">
                    {inst.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-500">{inst.designation}</p>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {inst.shortBio}
                  </p>
                  <div className="mt-auto pt-4">
                    <Link
                      to={`/instructors/${inst.slug}`}
                      className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-xs font-semibold text-[#0B1120] transition-colors hover:border-[#0B63F6] hover:bg-[#0B63F6] hover:text-white"
                    >
                      প্রোফাইল দেখুন
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. STUDENT REVIEWS — CONTINUOUS DUAL-ROW MARQUEE */}
      <section className="overflow-hidden border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0B63F6]">
                শিক্ষার্থীদের মতামত
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">
                শিক্ষার্থীরা যা বলছে
              </h2>
            </div>
            <p className="text-xs font-medium text-slate-500">
              প্রদর্শনী নমুনা রিভিউ (পরবর্তীতে যাচাইকৃত রিভিউ দিয়ে পরিবর্তনযোগ্য)
            </p>
          </div>
        </div>

        <div className="marquee-wrapper mt-8 space-y-5">
          <div className="animate-marquee-left gap-5">
            {rowOneReviews.map((item, idx) => (
              <div
                key={`r1-${item.id}-${idx}`}
                className="w-[320px] shrink-0 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 shadow-xs sm:w-[360px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-amber-400"
                    aria-label={`${toBanglaDigits(item.rating)} স্টার`}
                  >
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">{item.batch}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">“{item.review}”</p>
                <div className="mt-4 flex items-center gap-2.5 border-t border-slate-200/70 pt-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B63F6]/12 font-display text-xs font-bold text-[#0B63F6]">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#0B1120]">{item.studentName}</p>
                    <p className="truncate text-[11px] text-slate-500">{item.courseName}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="animate-marquee-right gap-5">
            {rowTwoReviews.map((item, idx) => (
              <div
                key={`r2-${item.id}-${idx}`}
                className="w-[320px] shrink-0 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 shadow-xs sm:w-[360px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-amber-400"
                    aria-label={`${toBanglaDigits(item.rating)} স্টার`}
                  >
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">{item.batch}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">“{item.review}”</p>
                <div className="mt-4 flex items-center gap-2.5 border-t border-slate-200/70 pt-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B63F6]/12 font-display text-xs font-bold text-[#0B63F6]">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#0B1120]">{item.studentName}</p>
                    <p className="truncate text-[11px] text-slate-500">{item.courseName}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ENROLLMENT CTA */}
      <section className="bg-[#021042] py-16 text-white">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/15 bg-gradient-to-br from-[#0634A5] via-[#042170] to-[#020E3B] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#5BB8FF]">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>{BRAND_INFO.name} · {BRAND_INFO.location}</span>
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                আপনার প্রস্তুতি শুরু করতে প্রস্তুত?
              </h2>
              <p className="text-sm text-slate-200 sm:text-base">
                পছন্দের কোর্স বেছে নিন অথবা ভর্তির যেকোনো তথ্যের জন্য সরাসরি WhatsApp-এ মেসেজ দিন।
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                to="/courses"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0A62FF] to-[#1484FF] px-6 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] whitespace-nowrap"
              >
                <span>কোর্স দেখুন</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/35 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
              >
                WhatsApp-এ কথা বলুন
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
