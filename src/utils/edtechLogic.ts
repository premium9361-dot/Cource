import type {
  Coupon,
  Course,
  ExamQuestion,
} from '../config/siteData';

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBanglaDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => BANGLA_DIGITS[Number(digit)] ?? digit);
}

export function formatBanglaPrice(amount: number): string {
  const formatted = Math.max(0, Math.round(amount)).toLocaleString('en-US');
  return `৳${toBanglaDigits(formatted)}`;
}

export interface PricingCalculation {
  originalPrice: number;
  discountedPrice: number;
  baseDiscountPercentage: number;
  couponDiscountAmount: number;
  finalPayable: number;
  couponApplied: Coupon | null;
  couponStatus: 'idle' | 'valid' | 'invalid';
  couponMessage: string;
}

export function calculateDiscountPercentage(
  originalPrice: number,
  discountedPrice: number
): number {
  if (originalPrice <= 0 || discountedPrice >= originalPrice) return 0;
  return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
}

export function applyCourseCoupon(
  originalPrice: number,
  discountedPrice: number,
  rawCode: string,
  availableCoupons: Coupon[]
): PricingCalculation {
  const baseDiscountPercentage = calculateDiscountPercentage(
    originalPrice,
    discountedPrice
  );
  const trimmed = rawCode.trim().toUpperCase();

  if (!trimmed) {
    return {
      originalPrice,
      discountedPrice,
      baseDiscountPercentage,
      couponDiscountAmount: 0,
      finalPayable: discountedPrice,
      couponApplied: null,
      couponStatus: 'invalid',
      couponMessage: 'অনুগ্রহ করে একটি কুপন কোড লিখুন।',
    };
  }

  const matched = availableCoupons.find(
    (c) => c.active && c.code.toUpperCase() === trimmed
  );

  if (!matched) {
    return {
      originalPrice,
      discountedPrice,
      baseDiscountPercentage,
      couponDiscountAmount: 0,
      finalPayable: discountedPrice,
      couponApplied: null,
      couponStatus: 'invalid',
      couponMessage: `"${trimmed}" কোডটি সঠিক নয়। ডেমো কোড: SHOPON20, RAJSHAHI15 বা SSC2027।`,
    };
  }

  let couponDiscountAmount = 0;
  if (matched.discountType === 'percentage') {
    couponDiscountAmount = Math.round((discountedPrice * matched.discountValue) / 100);
  } else {
    couponDiscountAmount = Math.min(discountedPrice, matched.discountValue);
  }

  const finalPayable = Math.max(0, discountedPrice - couponDiscountAmount);

  return {
    originalPrice,
    discountedPrice,
    baseDiscountPercentage,
    couponDiscountAmount,
    finalPayable,
    couponApplied: matched,
    couponStatus: 'valid',
    couponMessage: `${matched.code} প্রয়োগ হয়েছে: ${matched.description} (-${formatBanglaPrice(couponDiscountAmount)})।`,
  };
}

export type CourseSortOption = 'featured' | 'price-low' | 'price-high' | 'rating' | 'popular';

export function filterAndSortCourses(
  courses: Course[],
  options: {
    searchQuery: string;
    category: string;
    marketCategory?: string;
    sortBy: CourseSortOption;
  }
): Course[] {
  const query = options.searchQuery.trim().toLowerCase();
  const category = options.category;
  const marketCategory = options.marketCategory || 'all';

  const filtered = courses.filter((course) => {
    const matchesMarket =
      marketCategory === 'all' ||
      course.marketCategories.includes(marketCategory as Course['marketCategories'][number]);
    if (!matchesMarket) return false;

    const matchesCategory = category === 'All' || course.category === category;
    if (!matchesCategory) return false;
    if (!query) return true;
    return (
      course.title.toLowerCase().includes(query) ||
      course.subtitle.toLowerCase().includes(query) ||
      course.instructorName.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query) ||
      course.batchLabel.toLowerCase().includes(query)
    );
  });

  const sorted = [...filtered];
  switch (options.sortBy) {
    case 'price-low':
      sorted.sort((a, b) => a.discountedPrice - b.discountedPrice);
      break;
    case 'price-high':
      sorted.sort((a, b) => b.discountedPrice - a.discountedPrice);
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'popular':
      sorted.sort((a, b) => b.enrolledCount - a.enrolledCount);
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }
  return sorted;
}

export interface ExamEvaluation {
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  marksObtained: number;
  totalMarks: number;
  percentage: number;
  grade: string;
}

export function computeLetterGrade(percentage: number): string {
  if (percentage >= 80) return 'A+';
  if (percentage >= 70) return 'A';
  if (percentage >= 60) return 'A-';
  if (percentage >= 50) return 'B';
  if (percentage >= 40) return 'C';
  if (percentage >= 33) return 'D';
  return 'F';
}

export function evaluateExamSubmission(
  questions: ExamQuestion[],
  answers: Record<string, number>,
  totalMarks: number
): ExamEvaluation {
  const totalQ = questions.length;
  if (totalQ === 0) {
    return {
      correctCount: 0,
      incorrectCount: 0,
      unansweredCount: 0,
      marksObtained: 0,
      totalMarks,
      percentage: 0,
      grade: 'N/A',
    };
  }

  let correctCount = 0;
  let unansweredCount = 0;

  for (const q of questions) {
    const selected = answers[q.id];
    if (selected === undefined || selected === null) {
      unansweredCount += 1;
    } else if (selected === q.correctIndex) {
      correctCount += 1;
    }
  }

  const incorrectCount = totalQ - correctCount - unansweredCount;
  const marksPerQuestion = totalMarks / totalQ;
  const marksObtained = Math.round(correctCount * marksPerQuestion);
  const percentage = totalMarks > 0 ? Math.round((marksObtained / totalMarks) * 100) : 0;

  return {
    correctCount,
    incorrectCount,
    unansweredCount,
    marksObtained,
    totalMarks,
    percentage,
    grade: computeLetterGrade(percentage),
  };
}

export function validateAuthCredentials(params: {
  mode: 'login' | 'signup';
  fullName?: string;
  email: string;
  password: string;
  confirmPassword?: string;
}): { valid: boolean; error?: string } {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (params.mode === 'signup' && (!params.fullName || params.fullName.trim().length < 2)) {
    return { valid: false, error: 'অনুগ্রহ করে আপনার পুরো নাম লিখুন (কমপক্ষে ২ অক্ষর)।' };
  }
  if (!emailRegex.test(params.email.trim())) {
    return { valid: false, error: 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা দিন।' };
  }
  if (params.password.length < 6) {
    return { valid: false, error: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।' };
  }
  if (params.mode === 'signup' && params.password !== params.confirmPassword) {
    return { valid: false, error: 'পাসওয়ার্ড এবং কনফার্ম পাসওয়ার্ড মিলছে না।' };
  }
  return { valid: true };
}
