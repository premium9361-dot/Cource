import { Link } from 'react-router-dom';
import { Facebook, Mail, MapPin, MessageCircle, Phone, Youtube } from 'lucide-react';
import { BRAND_INFO, COURSE_CATEGORIES } from '../config/siteData';
import { usePlatform } from '../context/PlatformContext';

export function Footer() {
  const { openLegalDoc } = usePlatform();

  return (
    <footer className="border-t border-slate-800 bg-[#070B14] text-slate-300">
      <div className="mx-auto max-w-[1220px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column with Transparent Logo */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={BRAND_INFO.logoUrl}
                alt="Shopon's Classroom Logo"
                className="h-11 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-display text-lg font-bold text-white tracking-tight">
                  {BRAND_INFO.name}
                </p>
                <p className="text-xs text-slate-400">{BRAND_INFO.tagline}</p>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              রাজশাহী থেকে পরিচালিত একটি আধুনিক Online Learning প্ল্যাটফর্ম—সহজ ক্লাস, গোছানো
              সাজেশন ও পরীক্ষা প্রস্তুতির জন্য।
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="h-4 w-4 text-[#4F6DF5] shrink-0" aria-hidden="true" />
              <span>{BRAND_INFO.location}</span>
            </div>
          </div>

          {/* Course Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">কোর্স ক্যাটাগরি</h3>
            <ul className="space-y-2 text-sm">
              {COURSE_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/courses?category=${cat.slug}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">দ্রুত লিংক</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-slate-400 transition-colors hover:text-white">
                  হোম
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-slate-400 transition-colors hover:text-white">
                  কোর্সসমূহ
                </Link>
              </li>
              <li>
                <Link to="/instructors" className="text-slate-400 transition-colors hover:text-white">
                  ইন্সট্রাক্টর
                </Link>
              </li>
              <li>
                <Link to="/exams" className="text-slate-400 transition-colors hover:text-white">
                  পরীক্ষা
                </Link>
              </li>
              <li>
                <Link to="/results" className="text-slate-400 transition-colors hover:text-white">
                  ফলাফল
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info & Socials */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">যোগাযোগ</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#4F6DF5] shrink-0" aria-hidden="true" />
                  <span className="break-all">{BRAND_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-white tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#4F6DF5] shrink-0" aria-hidden="true" />
                  <span>{BRAND_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-emerald-400"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
                  <span>WhatsApp সাপোর্ট</span>
                </a>
              </li>
              <li className="flex items-center gap-4 pt-1">
                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shopon's Classroom Facebook Page"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white"
                >
                  <Facebook className="h-4 w-4 text-[#4F6DF5]" aria-hidden="true" />
                  Facebook
                </a>
                <a
                  href={BRAND_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shopon's Classroom YouTube Channel"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-rose-400"
                >
                  <Youtube className="h-4 w-4 text-rose-500" aria-hidden="true" />
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© ২০২৬ {BRAND_INFO.name} · {BRAND_INFO.location}। সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => openLegalDoc('privacy')}
              className="text-slate-400 transition-colors hover:text-white cursor-pointer"
            >
              গোপনীয়তা নীতি
            </button>
            <button
              type="button"
              onClick={() => openLegalDoc('terms')}
              className="text-slate-400 transition-colors hover:text-white cursor-pointer"
            >
              শর্তাবলী
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
