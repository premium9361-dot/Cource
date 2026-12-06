import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, CreditCard, Lock, ShieldCheck, Tag, X } from 'lucide-react';
import { BRAND_INFO, COUPONS } from '../config/siteData';
import { usePlatform } from '../context/PlatformContext';
import {
  applyCourseCoupon,
  formatBanglaPrice,
  toBanglaDigits,
  validateAuthCredentials,
} from '../utils/edtechLogic';

export function AuthEnrollmentModal() {
  const {
    user,
    authModalOpen,
    authMode,
    pendingCourse,
    pendingCouponCode,
    closeAuthModal,
    setAuthMode,
    loginDemoUser,
    completeCourseEnrollment,
  } = usePlatform();

  const [step, setStep] = useState<'auth' | 'forgot' | 'checkout' | 'success'>('auth');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [forgotSent, setForgotSent] = useState(false);

  const [couponInput, setCouponInput] = useState('');
  const [appliedCode, setAppliedCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'nagad' | 'card'>('bkash');

  useEffect(() => {
    if (!authModalOpen) return;
    setAuthError(null);
    setForgotSent(false);
    setCouponInput(pendingCouponCode || '');
    setAppliedCode(pendingCouponCode || '');
    if (user && pendingCourse) {
      setStep('checkout');
    } else {
      setStep('auth');
    }
  }, [authModalOpen, user, pendingCourse, pendingCouponCode]);

  if (!authModalOpen) return null;

  const pricing = pendingCourse
    ? applyCourseCoupon(
        pendingCourse.originalPrice,
        pendingCourse.discountedPrice,
        appliedCode,
        COUPONS
      )
    : null;

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateAuthCredentials({
      mode: authMode,
      fullName,
      email,
      password,
      confirmPassword,
    });

    if (!validation.valid) {
      setAuthError(validation.error || 'অনুগ্রহ করে সঠিক তথ্য দিন।');
      return;
    }

    setAuthError(null);
    const derivedName =
      authMode === 'signup'
        ? fullName.trim()
        : email.split('@')[0]?.replace(/[._-]/g, ' ') || 'শিক্ষার্থী';

    loginDemoUser({
      name: derivedName,
      email: email.trim(),
      studentId: 'SC-2027-001',
    });

    if (pendingCourse) {
      setStep('checkout');
    } else {
      closeAuthModal();
    }
  };

  const handleGoogleDemoLogin = () => {
    loginDemoUser({
      name: 'ডেমো শিক্ষার্থী',
      email: 'student.demo@shoponsclassroom.edu.bd',
      studentId: 'SC-2027-001',
    });
    if (pendingCourse) {
      setStep('checkout');
    } else {
      closeAuthModal();
    }
  };

  const handleApplyCoupon = () => {
    setAppliedCode(couponInput);
  };

  const handleConfirmEnrollment = () => {
    if (pendingCourse) {
      completeCourseEnrollment(pendingCourse.slug);
    }
    setStep('success');
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-enroll-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAuthModal}
          className="fixed inset-0 bg-[#070B14]/65 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0A1020] p-1">
                <img
                  src={BRAND_INFO.logoUrl}
                  alt="Shopon's Classroom"
                  className="h-full w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h2 id="auth-enroll-title" className="font-display text-base font-bold text-[#0B1120]">
                  {step === 'auth' && (authMode === 'login' ? 'শিক্ষার্থী লগইন' : 'নতুন শিক্ষার্থী রেজিস্ট্রেশন')}
                  {step === 'forgot' && 'পাসওয়ার্ড রিসেট'}
                  {step === 'checkout' && 'কোর্স ভর্তি সারাংশ'}
                  {step === 'success' && 'ভর্তি সম্পন্ন হয়েছে (ডেমো)'}
                </h2>
                <p className="text-[11px] text-slate-500">
                  ফ্রন্টএন্ড প্রদর্শনী ধাপ — বাস্তব পেমেন্ট গেটওয়ে পরবর্তীতে যুক্ত হবে
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeAuthModal}
              aria-label="লগইন ও ভর্তি উইন্ডো বন্ধ করুন"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6">
            {step === 'auth' && (
              <>
                <div className="mb-5 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('login');
                      setAuthError(null);
                    }}
                    className={`h-9 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                      authMode === 'login'
                        ? 'bg-white text-[#0B1120] shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    লগইন
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signup');
                      setAuthError(null);
                    }}
                    className={`h-9 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                      authMode === 'signup'
                        ? 'bg-white text-[#0B1120] shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    সাইন আপ
                  </button>
                </div>

                {pendingCourse && (
                  <div className="mb-5 rounded-xl border border-[#4F6DF5]/20 bg-[#4F6DF5]/5 px-4 py-3 text-xs text-slate-700">
                    <span className="font-semibold text-[#0B1120]">নির্বাচিত কোর্স:</span>{' '}
                    {pendingCourse.title}
                  </div>
                )}

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  {authMode === 'signup' && (
                    <div>
                      <label htmlFor="auth-fullname" className="mb-1.5 block text-xs font-semibold text-slate-700">
                        পূর্ণ নাম
                      </label>
                      <input
                        id="auth-fullname"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="যেমন: তানভীর আহমেদ"
                        className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-[#0B1120] outline-none transition-colors focus:border-[#4F6DF5] focus:ring-2 focus:ring-[#4F6DF5]/20"
                      />
                    </div>
                  )}

                  <div>
                    <label htmlFor="auth-email" className="mb-1.5 block text-xs font-semibold text-slate-700">
                      ইমেইল ঠিকানা
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@example.com"
                      className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-[#0B1120] outline-none transition-colors focus:border-[#4F6DF5] focus:ring-2 focus:ring-[#4F6DF5]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="auth-password" className="mb-1.5 block text-xs font-semibold text-slate-700">
                      পাসওয়ার্ড
                    </label>
                    <input
                      id="auth-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="কমপক্ষে ৬ অক্ষর"
                      className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-[#0B1120] outline-none transition-colors focus:border-[#4F6DF5] focus:ring-2 focus:ring-[#4F6DF5]/20"
                    />
                  </div>

                  {authMode === 'signup' && (
                    <div>
                      <label htmlFor="auth-confirm-password" className="mb-1.5 block text-xs font-semibold text-slate-700">
                        কনফার্ম পাসওয়ার্ড
                      </label>
                      <input
                        id="auth-confirm-password"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="পুনরায় পাসওয়ার্ড দিন"
                        className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-[#0B1120] outline-none transition-colors focus:border-[#4F6DF5] focus:ring-2 focus:ring-[#4F6DF5]/20"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs">
                    <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-[#4F6DF5] focus:ring-[#4F6DF5]"
                      />
                      মনে রাখুন
                    </label>
                    {authMode === 'login' && (
                      <button
                        type="button"
                        onClick={() => setStep('forgot')}
                        className="font-semibold text-[#4F6DF5] hover:underline cursor-pointer"
                      >
                        পাসওয়ার্ড ভুলে গেছেন?
                      </button>
                    )}
                  </div>

                  {authError && (
                    <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                      {authError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#4F6DF5] text-sm font-semibold text-white transition-all hover:bg-[#3B57E0] active:scale-[0.98] cursor-pointer"
                  >
                    {authMode === 'login'
                      ? pendingCourse
                        ? 'লগইন করে ভর্তিতে যান'
                        : 'লগইন করুন'
                      : pendingCourse
                        ? 'রেজিস্ট্রেশন করে ভর্তিতে যান'
                        : 'একাউন্ট তৈরি করুন'}
                  </button>
                </form>

                <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
                  <span className="h-px flex-1 bg-slate-200" />
                  <span>অথবা</span>
                  <span className="h-px flex-1 bg-slate-200" />
                </div>

                <button
                  type="button"
                  onClick={handleGoogleDemoLogin}
                  className="inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                  Google দিয়ে এগিয়ে যান (Demo UI)
                </button>
              </>
            )}

            {step === 'forgot' && (
              <div className="space-y-4">
                <p className="text-sm text-slate-600">
                  পাসওয়ার্ড রিসেট প্রিভিউ দেখতে আপনার ইমেইল ঠিকানা লিখুন।
                </p>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  aria-label="রিসেট ইমেইল ঠিকানা"
                  className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-[#4F6DF5]"
                />
                {forgotSent && (
                  <p className="rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700">
                    ডেমো প্রিভিউ: লাইভ সিস্টেম যুক্ত হলে {email || 'আপনার ইমেইলে'} রিসেট লিংক পাঠানো হবে।
                  </p>
                )}
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStep('auth')}
                    className="h-11 flex-1 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 cursor-pointer"
                  >
                    লগইনে ফিরুন
                  </button>
                  <button
                    type="button"
                    onClick={() => setForgotSent(true)}
                    className="h-11 flex-1 rounded-xl bg-[#4F6DF5] text-sm font-semibold text-white cursor-pointer"
                  >
                    রিসেট প্রিভিউ
                  </button>
                </div>
              </div>
            )}

            {step === 'checkout' && pendingCourse && pricing && (
              <div className="space-y-5">
                <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 p-3">
                  <img
                    src={pendingCourse.thumbnail}
                    alt={pendingCourse.title}
                    className="h-16 w-28 shrink-0 rounded-lg object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#4F6DF5]">{pendingCourse.batchLabel}</p>
                    <h3 className="truncate font-display text-sm font-bold text-[#0B1120]">
                      {pendingCourse.title}
                    </h3>
                    <p className="text-xs text-slate-500">ইন্সট্রাক্টর: {pendingCourse.instructorName}</p>
                  </div>
                </div>

                {/* Coupon */}
                <div>
                  <label htmlFor="modal-coupon" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    কুপন কোড ব্যবহার করুন (ডেমো: SHOPON20)
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="modal-coupon"
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="কুপন কোড লিখুন"
                        className="h-10 w-full rounded-xl border border-slate-200 pl-9 pr-3 text-sm uppercase outline-none focus:border-[#4F6DF5]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="h-10 rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                    >
                      প্রয়োগ করুন
                    </button>
                  </div>
                  {appliedCode && (
                    <p
                      className={`mt-1.5 text-xs font-medium ${
                        pricing.couponStatus === 'valid' ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      {pricing.couponMessage}
                    </p>
                  )}
                </div>

                {/* Price Summary */}
                <div className="space-y-2 rounded-xl bg-slate-50 p-4 text-sm tabular-nums">
                  <div className="flex justify-between text-slate-600">
                    <span>আগের মূল্য</span>
                    <span className="line-through">{formatBanglaPrice(pricing.originalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>বর্তমান মূল্য ({toBanglaDigits(pricing.baseDiscountPercentage)}% ছাড়)</span>
                    <span>{formatBanglaPrice(pricing.discountedPrice)}</span>
                  </div>
                  {pricing.couponDiscountAmount > 0 && (
                    <div className="flex justify-between font-medium text-emerald-700">
                      <span>কুপন ছাড় ({pricing.couponApplied?.code})</span>
                      <span>-{formatBanglaPrice(pricing.couponDiscountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-slate-200 pt-2.5 text-base font-bold text-[#0B1120]">
                    <span>সর্বমোট প্রদেয়</span>
                    <span>{formatBanglaPrice(pricing.finalPayable)}</span>
                  </div>
                </div>

                {/* Payment Method Placeholder */}
                <div>
                  <p className="mb-2 text-xs font-semibold text-slate-700">
                    পেমেন্ট মাধ্যম নির্বাচন (ডেমো প্রদর্শনী)
                  </p>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: 'bkash', label: 'bKash' },
                      { id: 'nagad', label: 'Nagad' },
                      { id: 'card', label: 'Card / Bank' },
                    ].map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id as 'bkash' | 'nagad' | 'card')}
                        className={`flex h-11 items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          paymentMethod === method.id
                            ? 'border-[#4F6DF5] bg-[#4F6DF5]/8 text-[#4F6DF5]'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                        {method.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmEnrollment}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#4F6DF5] text-sm font-semibold text-white transition-all hover:bg-[#3B57E0] active:scale-[0.98] cursor-pointer"
                >
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  ডেমো ভর্তি নিশ্চিত করুন ({formatBanglaPrice(pricing.finalPayable)})
                </button>
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  এটি ফ্রন্টএন্ড চেকআউট প্রিভিউ — সরাসরি ভর্তির জন্য WhatsApp-এ যোগাযোগ করুন।
                </p>
              </div>
            )}

            {step === 'success' && (
              <div className="space-y-4 py-3 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0B1120]">
                  ডেমো ভর্তি সম্পন্ন হয়েছে
                </h3>
                <p className="text-sm text-slate-600">
                  <span className="font-semibold text-[#0B1120]">{pendingCourse?.title}</span>{' '}
                  কোর্সে আপনার প্রদর্শনী ভর্তি সংরক্ষিত হয়েছে। সরাসরি ভর্তি নিশ্চিত করতে WhatsApp-এ
                  মেসেজ দিন।
                </p>
                <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                  <a
                    href={BRAND_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-[#25D366] px-4 text-sm font-semibold text-white"
                  >
                    WhatsApp-এ নিশ্চিত করুন
                  </a>
                  <button
                    type="button"
                    onClick={closeAuthModal}
                    className="inline-flex h-11 flex-1 items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 cursor-pointer"
                  >
                    সম্পন্ন
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
