import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyCourseCoupon,
  calculateDiscountPercentage,
  evaluateExamSubmission,
  filterAndSortCourses,
  formatBanglaPrice,
  toBanglaDigits,
  validateAuthCredentials,
} from './edtechLogic';
import { COUPONS, COURSES, EXAMS } from '../config/siteData';

test('toBanglaDigits and formatBanglaPrice convert prices to Bengali numerals', () => {
  assert.equal(toBanglaDigits(2027), '২০২৭');
  assert.equal(formatBanglaPrice(1500), '৳১,৫০০');
  assert.equal(formatBanglaPrice(2000), '৳২,০০০');
});

test('all courses respect minimum > 1000 BDT pricing and consistent discount logic', () => {
  for (const course of COURSES) {
    assert.ok(course.discountedPrice > 1000, `${course.slug} discountedPrice should be > 1000`);
    assert.ok(course.originalPrice > course.discountedPrice, `${course.slug} originalPrice should exceed discountedPrice`);
    assert.ok(calculateDiscountPercentage(course.originalPrice, course.discountedPrice) > 0);
  }
});

test('applyCourseCoupon applies percentage and fixed coupons accurately', () => {
  const pctResult = applyCourseCoupon(2000, 1500, 'shopon20', COUPONS);
  assert.equal(pctResult.couponStatus, 'valid');
  assert.equal(pctResult.couponDiscountAmount, 300);
  assert.equal(pctResult.finalPayable, 1200);

  const fixedResult = applyCourseCoupon(2000, 1500, 'SSC2027', COUPONS);
  assert.equal(fixedResult.couponStatus, 'valid');
  assert.equal(fixedResult.couponDiscountAmount, 200);
  assert.equal(fixedResult.finalPayable, 1300);

  const invalidResult = applyCourseCoupon(2000, 1500, 'BADCODE', COUPONS);
  assert.equal(invalidResult.couponStatus, 'invalid');
  assert.equal(invalidResult.finalPayable, 1500);
});

test('filterAndSortCourses filters by marketCategory, subject category, and search query', () => {
  const scienceCourses = filterAndSortCourses(COURSES, {
    searchQuery: '',
    category: 'All',
    marketCategory: 'science-physics',
    sortBy: 'featured',
  });
  assert.equal(scienceCourses.length, 2);

  const techCourses = filterAndSortCourses(COURSES, {
    searchQuery: '',
    category: 'All',
    marketCategory: 'technology',
    sortBy: 'featured',
  });
  assert.equal(techCourses.length, 1);
  assert.equal(techCourses[0].category, 'ICT');
});

test('evaluateExamSubmission scores MCQ answers and computes letter grade', () => {
  const demoExam = EXAMS[0];
  const answers: Record<string, number> = {};
  demoExam.questions.forEach((q) => {
    answers[q.id] = q.correctIndex;
  });

  const perfect = evaluateExamSubmission(demoExam.questions, answers, demoExam.totalMarks);
  assert.equal(perfect.correctCount, demoExam.questions.length);
  assert.equal(perfect.marksObtained, demoExam.totalMarks);
  assert.equal(perfect.percentage, 100);
  assert.equal(perfect.grade, 'A+');
});

test('validateAuthCredentials enforces email, password length, and confirm match', () => {
  assert.equal(
    validateAuthCredentials({
      mode: 'login',
      email: 'student@example.com',
      password: 'password123',
    }).valid,
    true
  );

  assert.equal(
    validateAuthCredentials({
      mode: 'signup',
      fullName: 'আমিনা রহমান',
      email: 'amina@example.com',
      password: 'secret123',
      confirmPassword: 'different',
    }).valid,
    false
  );
});
