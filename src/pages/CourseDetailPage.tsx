import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  Lock,
  Play,
  PlayCircle,
  ShieldCheck,
  Star,
  Tag,
  Users,
  Video,
} from 'lucide-react';
import { BRAND_INFO, COUPONS, COURSES, INSTRUCTORS } from '../config/siteData';
import {
  applyCourseCoupon,
  formatBanglaPrice,
  toBanglaDigits,
} from '../utils/edtechLogic';
import { usePlatform } from '../context/PlatformContext';
import { CourseCard } from '../components/CourseCard';

export function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const { enrolledSlugs, openAuthModal, user } = usePlatform();

  const course = COURSES.find((c) => c.slug === slug);
  const instructor = INSTRUCTORS.find((inst) => inst.slug === course?.instructorSlug);
  const relatedCourses = COURSES.filter((c) => c.slug !== slug).slice(0, 3);

  const [couponInput, setCouponInput] = useState('');
  const [appliedCode, setAppliedCode] = useState('');
  const [openModuleId, setOpenModuleId] = useState<string | null>(
    course?.curriculum[0]?.id ?? null
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [videoRequested, setVideoRequested] = useState(false);
  const [videoLoading, setVideoLoading] = useState(false);

  useEffect(() => {
    if (course) {
      document.title = `${course.title} — ${BRAND_INFO.name}`;
      setOpenModuleId(course.curriculum[0]?.id ?? null);
      setCouponInput('');
      setAppliedCode('');
      setVideoRequested(false);
      setVideoLoading(false);
    }
  }, [course]);

  useEffect(() => {
    if (location.hash === '#enroll') {
      const el = document.getElementById('enroll');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [slug, location.hash]);

  if (!course) {
    return (
      <div className="mx-auto max-w-[1220px] px-4 pb-20 pt-32 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-[#0B1120]">কোর্সটি পাওয়া যায়নি</h1>
        <p className="mt-2 text-sm text-slate-600">
          অনুগ্রহ করে কোর্স তালিকা থেকে সঠিক কোর্স নির্বাচন করুন।
        </p>
        <Link
          to="/courses"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#4F6DF5] px-5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          কোর্স তালিকায় ফিরুন
        </Link>
      </div>
    );
  }

  const pricing = applyCourseCoupon(
    course.originalPrice,
    course.discountedPrice,
    appliedCode,
    COUPONS
  );
  const isEnrolled = enrolledSlugs.includes(course.slug);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedCode(couponInput);
  };

  const handleEnrollAction = () => {
    openAuthModal(user ? 'login' : 'signup', course, pricing.couponApplied?.code || '');
  };

  const handlePlayDemoVideo = () => {
    setVideoRequested(true);
    if (course.demoVideoUrl) {
      setVideoLoading(true);
    }
  };

  return (
    <div className="bg-[#F8FAFC] pb-20">
      {/* Course Hero */}
      <section className="bg-[#070B14] pb-12 pt-28 text-white sm:pb-14 sm:pt-32">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            সব কোর্সে ফিরুন
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7B93FF]">
                <span>{course.category}</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>{course.batchLabel}</span>
                {course.badge && (
                  <>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="text-emerald-400">{course.badge}</span>
                  </>
                )}
              </div>

              <h1
                className="font-display text-2xl font-bold leading-snug text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {course.title}
              </h1>

              <p className="text-base text-slate-300">{course.subtitle}</p>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
                {course.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-300 tabular-nums">
                <span>
                  ইন্সট্রাক্টর:{' '}
                  <Link
                    to={`/instructors/${course.instructorSlug}`}
                    className="font-semibold text-white underline-offset-4 hover:text-[#7B93FF] hover:underline"
                  >
                    {course.instructorName}
                  </Link>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                  <strong className="text-white">{toBanglaDigits(course.rating.toFixed(1))}</strong>{' '}
                  ({toBanglaDigits(course.reviewsCount)}টি রিভিউ)
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  {toBanglaDigits(course.enrolledCount)}+ শিক্ষার্থী
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  {course.duration}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-3 lg:hidden">
                <div className="flex items-baseline gap-2 tabular-nums">
                  <span className="font-display text-2xl font-bold text-white">
                    {formatBanglaPrice(pricing.finalPayable)}
                  </span>
                  <span className="text-sm text-slate-400 line-through">
                    {formatBanglaPrice(course.originalPrice)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleEnrollAction}
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-[#4F6DF5] px-6 text-sm font-semibold text-white cursor-pointer"
                >
                  {isEnrolled ? 'ভর্তি সম্পন্ন (ডেমো)' : 'ভর্তি হোন'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="aspect-video w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content + Sticky Pricing Card */}
      <section className="mx-auto max-w-[1220px] px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {/* Course Overview */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#0B1120]">কোর্স পরিচিতি</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {course.overview}
              </p>

              <h3 className="mt-7 font-display text-lg font-bold text-[#0B1120]">
                এই কোর্স থেকে যা শিখবেন
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {course.whatYouWillLearn.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4F6DF5]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dedicated Course Demo Video Section */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-[#4F6DF5]" aria-hidden="true" />
                  <h2 className="font-display text-xl font-bold text-[#0B1120]">
                    কোর্স ডেমো ভিডিও
                  </h2>
                </div>
                <span className="text-xs font-medium text-slate-500">ফ্রি প্রিভিউ ক্লাস</span>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1120]">
                {videoRequested && course.demoVideoUrl ? (
                  <div className="relative aspect-video w-full bg-black">
                    {videoLoading && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white">
                        <Loader2 className="h-7 w-7 animate-spin text-[#4F6DF5]" />
                        <span className="text-xs text-slate-300">ডেমো ভিডিও লোড হচ্ছে...</span>
                      </div>
                    )}
                    <iframe
                      src={course.demoVideoUrl}
                      title={`${course.title} ডেমো ভিডিও`}
                      onLoad={() => setVideoLoading(false)}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-video w-full overflow-hidden">
                    <img
                      src={course.thumbnail}
                      alt={`${course.title} ডেমো ভিডিও প্রিভিউ`}
                      className="h-full w-full object-cover opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#070B14]/60 p-4 text-center">
                      {!videoRequested ? (
                        <button
                          type="button"
                          onClick={handlePlayDemoVideo}
                          aria-label="কোর্স ডেমো ভিডিও চালু করুন"
                          className="group flex flex-col items-center gap-3 cursor-pointer"
                        >
                          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#4F6DF5] text-white shadow-[0_12px_32px_rgba(79,109,245,0.5)] transition-transform duration-200 group-hover:scale-110">
                            <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                          </span>
                          <span className="rounded-xl bg-black/55 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                            ডেমো ক্লাস দেখুন
                          </span>
                        </button>
                      ) : (
                        <div className="max-w-md rounded-2xl border border-white/15 bg-[#0A1020]/90 p-5 text-white backdrop-blur-md">
                          <p className="font-display text-base font-bold">
                            ডেমো ভিডিও খুব শীঘ্রই যুক্ত করা হবে
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                            এই কোর্সের ফ্রি ডেমো ভিডিও লিংক এখনো যুক্ত করা হয়নি। ক্লাস সম্পর্কিত
                            তথ্যের জন্য WhatsApp-এ যোগাযোগ করুন।
                          </p>
                          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                            <a
                              href={BRAND_INFO.whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-9 items-center rounded-lg bg-[#25D366] px-4 text-xs font-semibold text-white"
                            >
                              WhatsApp-এ জানুন
                            </a>
                            <button
                              type="button"
                              onClick={() => setVideoRequested(false)}
                              className="inline-flex h-9 items-center rounded-lg border border-white/20 px-4 text-xs font-semibold text-slate-200 cursor-pointer"
                            >
                              বন্ধ করুন
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Curriculum Accordion */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#0B1120]">কোর্স সিলেবাস</h2>
                <p className="text-xs font-medium text-slate-500 tabular-nums">
                  {toBanglaDigits(course.curriculum.length)}টি মডিউল · {toBanglaDigits(course.lessonsCount)}টি ক্লাস · {course.duration}
                </p>
              </div>

              <div className="mt-5 space-y-3">
                {course.curriculum.map((mod) => {
                  const isOpen = openModuleId === mod.id;
                  return (
                    <div
                      key={mod.id}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]/60"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenModuleId(isOpen ? null : mod.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-100/70 cursor-pointer"
                      >
                        <div>
                          <p className="font-display text-sm font-bold text-[#0B1120] sm:text-base">
                            {mod.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                            {toBanglaDigits(mod.lessons.length)}টি ক্লাস · {mod.duration}
                          </p>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden border-t border-slate-200 bg-white"
                          >
                            <ul className="divide-y divide-slate-100">
                              {mod.lessons.map((lesson) => (
                                <li
                                  key={lesson.id}
                                  className="flex items-center justify-between gap-3 px-5 py-3 text-sm"
                                >
                                  <div className="flex items-center gap-2.5 text-slate-700">
                                    {lesson.isPreview ? (
                                      <PlayCircle
                                        className="h-4 w-4 shrink-0 text-[#4F6DF5]"
                                        aria-hidden="true"
                                      />
                                    ) : (
                                      <Lock
                                        className="h-4 w-4 shrink-0 text-slate-400"
                                        aria-hidden="true"
                                      />
                                    )}
                                    <span>{lesson.title}</span>
                                  </div>
                                  <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
                                    {lesson.duration}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Requirements & Benefits */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-[#0B1120]">কাদের জন্য কোর্সটি</h3>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                  {course.whoShouldEnroll.map((who, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F6DF5]" />
                      <span>{who}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-6 font-display text-lg font-bold text-[#0B1120]">প্রয়োজনীয় উপকরণ</h3>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                  {course.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-[#0B1120]">কোর্সের সুবিধাসমূহ</h3>
                <ul className="mt-3 space-y-3 text-sm text-slate-600">
                  {course.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Instructor Profile Box */}
            {instructor && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4F6DF5]">
                  কোর্স ইন্সট্রাক্টর
                </p>
                <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
                  <img
                    src={instructor.avatarImage}
                    alt={instructor.name}
                    className={`h-24 w-24 shrink-0 rounded-2xl object-cover ${
                      instructor.avatarPosition || 'object-top'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-bold text-[#0B1120]">
                      {instructor.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500">{instructor.designation}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {instructor.shortBio}
                    </p>
                    <Link
                      to={`/instructors/${instructor.slug}`}
                      className="mt-3 inline-flex text-xs font-semibold text-[#4F6DF5] hover:underline"
                    >
                      সম্পূর্ণ প্রোফাইল দেখুন →
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* FAQs */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#0B1120]">সাধারণ জিজ্ঞাসা (FAQ)</h2>
              <div className="mt-4 divide-y divide-slate-100">
                {course.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={idx} className="py-3.5">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-[#0B1120] cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sticky Pricing & Enrollment Card */}
          <aside className="lg:col-span-4">
            <div
              id="enroll"
              className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_14px_34px_-16px_rgba(11,17,32,0.12)]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2.5 tabular-nums">
                  <span className="font-display text-3xl font-bold text-[#0B1120]">
                    {formatBanglaPrice(pricing.finalPayable)}
                  </span>
                  <span className="text-sm text-slate-400 line-through">
                    {formatBanglaPrice(pricing.originalPrice)}
                  </span>
                </div>
                {pricing.baseDiscountPercentage > 0 && (
                  <span className="text-xs font-bold text-emerald-700 tabular-nums">
                    ছাড়: {toBanglaDigits(pricing.baseDiscountPercentage)}%
                  </span>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                <span>আগের মূল্য: {formatBanglaPrice(pricing.originalPrice)}</span>
                <span>বর্তমান মূল্য: {formatBanglaPrice(pricing.discountedPrice)}</span>
              </div>

              {/* Coupon Input */}
              <form onSubmit={handleApplyCoupon} className="mt-4 border-t border-slate-100 pt-4">
                <label htmlFor="detail-coupon" className="block text-xs font-semibold text-slate-700">
                  কুপন কোড আছে?
                </label>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  ডেমো কোড: <span className="font-mono font-semibold text-[#4F6DF5]">SHOPON20</span>,{' '}
                  <span className="font-mono font-semibold">RAJSHAHI15</span>,{' '}
                  <span className="font-mono font-semibold">SSC2027</span>
                </p>
                <div className="mt-2 flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="detail-coupon"
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="কুপন কোড লিখুন"
                      className="h-10 w-full rounded-xl border border-slate-200 pl-9 pr-3 text-xs font-semibold uppercase text-[#0B1120] outline-none focus:border-[#4F6DF5]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-10 rounded-xl bg-[#0B1120] px-4 text-xs font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                  >
                    প্রয়োগ করুন
                  </button>
                </div>

                {appliedCode && (
                  <div
                    role="status"
                    className={`mt-2 rounded-lg px-3 py-2 text-xs font-medium ${
                      pricing.couponStatus === 'valid'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {pricing.couponMessage}
                  </div>
                )}
              </form>

              {/* Price Breakdown */}
              <div className="mt-4 space-y-1.5 rounded-xl bg-[#F8FAFC] p-3.5 text-xs tabular-nums">
                <div className="flex justify-between text-slate-600">
                  <span>বর্তমান কোর্স মূল্য</span>
                  <span>{formatBanglaPrice(pricing.discountedPrice)}</span>
                </div>
                {pricing.couponDiscountAmount > 0 && (
                  <div className="flex justify-between font-semibold text-emerald-700">
                    <span>কুপন ছাড় ({pricing.couponApplied?.code})</span>
                    <span>-{formatBanglaPrice(pricing.couponDiscountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-[#0B1120]">
                  <span>সর্বমোট প্রদেয়</span>
                  <span>{formatBanglaPrice(pricing.finalPayable)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleEnrollAction}
                className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#4F6DF5] px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#3B57E0] active:scale-[0.98] cursor-pointer"
              >
                {isEnrolled ? 'ভর্তি সম্পন্ন (সারাংশ দেখুন)' : 'ভর্তি হোন'}
              </button>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[#4F6DF5]" aria-hidden="true" />
                  <span>{toBanglaDigits(course.lessonsCount)}টি গোছানো ক্লাস</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#4F6DF5]" aria-hidden="true" />
                  <span>{course.duration} মোট লেকচার</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>সরাসরি WhatsApp সাপোর্ট</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Courses */}
        <div className="mt-16 border-t border-slate-200 pt-12">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-[#0B1120]">আরও কোর্স দেখুন</h2>
            <Link to="/courses" className="text-xs font-semibold text-[#4F6DF5] hover:underline">
              সব কোর্স →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedCourses.map((rel) => (
              <CourseCard key={rel.id} course={rel} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
