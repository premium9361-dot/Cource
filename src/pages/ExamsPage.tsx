import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileCheck2,
  HelpCircle,
  Play,
  RotateCcw,
} from 'lucide-react';
import { BRAND_INFO, EXAMS, type ExamItem } from '../config/siteData';
import {
  evaluateExamSubmission,
  toBanglaDigits,
  type ExamEvaluation,
} from '../utils/edtechLogic';

const EXAM_CATEGORIES = [
  { key: 'All', label: 'সব পরীক্ষা' },
  { key: 'SSC English', label: 'SSC English' },
  { key: 'SSC Science', label: 'SSC Science' },
  { key: 'SSC ICT', label: 'SSC ICT' },
  { key: 'SSC Bangla', label: 'SSC Bangla' },
] as const;

export function ExamsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeExam, setActiveExam] = useState<ExamItem | null>(null);
  const [phase, setPhase] = useState<'directory' | 'instructions' | 'running' | 'submitted'>('directory');

  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [evaluation, setEvaluation] = useState<ExamEvaluation | null>(null);

  useEffect(() => {
    document.title = `অনলাইন পরীক্ষা — ${BRAND_INFO.name}`;
  }, []);

  useEffect(() => {
    if (phase !== 'running' || !activeExam) return;
    if (secondsLeft <= 0) {
      const result = evaluateExamSubmission(
        activeExam.questions,
        answers,
        activeExam.totalMarks
      );
      setEvaluation(result);
      setConfirmOpen(false);
      setPhase('submitted');
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase, secondsLeft, activeExam, answers]);

  const filteredExams = EXAMS.filter(
    (ex) => selectedCategory === 'All' || ex.category === selectedCategory
  );
  const availableExams = filteredExams.filter((e) => e.status === 'available');
  const practiceExams = filteredExams.filter((e) => e.status === 'practice');
  const upcomingExams = filteredExams.filter((e) => e.status === 'upcoming');

  const openInstructions = (exam: ExamItem) => {
    setActiveExam(exam);
    setPhase('instructions');
  };

  const startExamNow = () => {
    if (!activeExam) return;
    setAnswers({});
    setCurrentQuestionIdx(0);
    setSecondsLeft(activeExam.durationMinutes * 60);
    setEvaluation(null);
    setConfirmOpen(false);
    setPhase('running');
  };

  const handleConfirmSubmit = () => {
    if (!activeExam) return;
    const result = evaluateExamSubmission(
      activeExam.questions,
      answers,
      activeExam.totalMarks
    );
    setEvaluation(result);
    setConfirmOpen(false);
    setPhase('submitted');
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return toBanglaDigits(`${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`);
  };

  // ইন্টারেক্টিভ পরীক্ষা রানার / নির্দেশনা / ফলাফল
  if (activeExam && phase !== 'directory') {
    const currentQ = activeExam.questions[currentQuestionIdx];
    const answeredCount = Object.keys(answers).length;

    return (
      <div className="min-h-[80vh] bg-[#F8FAFC] pb-20 pt-28 sm:pt-32">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
          <button
            type="button"
            onClick={() => {
              setPhase('directory');
              setActiveExam(null);
            }}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-600 transition-colors hover:text-[#0B1120]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            পরীক্ষা পোর্টালে ফিরে যান
          </button>

          {phase === 'instructions' && (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4F6DF5]">
                <span>{activeExam.category}</span>
                <span aria-hidden="true">·</span>
                <span>প্রদর্শনী (Demo) পরীক্ষা</span>
              </div>
              <h1 className="mt-2 font-display text-2xl font-bold text-[#0B1120] sm:text-3xl">
                {activeExam.title}
              </h1>

              <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl bg-[#F8FAFC] p-5 tabular-nums sm:grid-cols-3">
                <div>
                  <p className="text-xs text-slate-500">সময়কাল</p>
                  <p className="font-display text-xl font-bold text-[#0B1120]">
                    {toBanglaDigits(activeExam.durationMinutes)} মিনিট
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">মোট প্রশ্ন</p>
                  <p className="font-display text-xl font-bold text-[#0B1120]">
                    {toBanglaDigits(activeExam.totalQuestions)}টি MCQ
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">মোট নম্বর</p>
                  <p className="font-display text-xl font-bold text-[#0B1120]">
                    {toBanglaDigits(activeExam.totalMarks)} নম্বর
                  </p>
                </div>
              </div>

              <h2 className="mt-7 font-display text-base font-bold text-[#0B1120]">
                পরীক্ষার নির্দেশনাবলি
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                {activeExam.instructions.map((inst, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4F6DF5]"
                      aria-hidden="true"
                    />
                    <span>{inst}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={startExamNow}
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#4F6DF5] px-7 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#3B57E0] active:scale-[0.98]"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  এখনই পরীক্ষা শুরু করুন
                </button>
              </div>
            </div>
          )}

          {phase === 'running' && currentQ && (
            <div className="mt-6 space-y-6">
              {/* Top Exam Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
                <div>
                  <p className="text-xs font-semibold text-[#4F6DF5]">{activeExam.category}</p>
                  <h1 className="font-display text-base font-bold text-[#0B1120] sm:text-lg">
                    {activeExam.title}
                  </h1>
                </div>
                <div className="flex items-center gap-4 tabular-nums">
                  <div className="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700">
                    উত্তর দেওয়া হয়েছে: {toBanglaDigits(answeredCount)}/
                    {toBanglaDigits(activeExam.questions.length)}
                  </div>
                  <div
                    aria-live="polite"
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-sm font-bold ${
                      secondsLeft < 60
                        ? 'bg-rose-50 text-rose-700'
                        : 'bg-[#4F6DF5]/10 text-[#4F6DF5]'
                    }`}
                  >
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {formatTimer(secondsLeft)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Question Card */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 tabular-nums">
                    প্রশ্ন {toBanglaDigits(currentQuestionIdx + 1)} /{' '}
                    {toBanglaDigits(activeExam.questions.length)}
                  </p>
                  <h2 className="mt-3 font-display text-xl font-bold leading-snug text-[#0B1120]">
                    {currentQ.question}
                  </h2>

                  <div className="mt-6 space-y-3">
                    {currentQ.options.map((opt, idx) => {
                      const isSelected = answers[currentQ.id] === idx;
                      const letter = String.fromCharCode(65 + idx);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))
                          }
                          className={`flex w-full cursor-pointer items-center gap-3.5 rounded-xl border p-4 text-left text-sm transition-all ${
                            isSelected
                              ? 'border-[#4F6DF5] bg-[#4F6DF5]/8 font-semibold text-[#0B1120]'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                              isSelected
                                ? 'bg-[#4F6DF5] text-white'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {letter}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Prev / Next / Submit */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                    <button
                      type="button"
                      disabled={currentQuestionIdx === 0}
                      onClick={() => setCurrentQuestionIdx((i) => Math.max(0, i - 1))}
                      className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      আগের প্রশ্ন
                    </button>

                    <div className="flex items-center gap-2.5">
                      {currentQuestionIdx < activeExam.questions.length - 1 ? (
                        <button
                          type="button"
                          onClick={() =>
                            setCurrentQuestionIdx((i) =>
                              Math.min(activeExam.questions.length - 1, i + 1)
                            )
                          }
                          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#0B1120] px-5 text-xs font-semibold text-white hover:bg-slate-800"
                        >
                          পরবর্তী প্রশ্ন
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      ) : null}

                      <button
                        type="button"
                        onClick={() => setConfirmOpen(true)}
                        className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#4F6DF5] px-5 text-xs font-semibold text-white hover:bg-[#3B57E0]"
                      >
                        <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                        Submit Exam
                      </button>
                    </div>
                  </div>
                </div>

                {/* Question Palette */}
                <div className="h-fit rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4">
                  <h3 className="font-display text-sm font-bold text-[#0B1120]">
                    প্রশ্ন নেভিগেশন
                  </h3>
                  <div className="mt-4 grid grid-cols-5 gap-2">
                    {activeExam.questions.map((q, idx) => {
                      const answered = answers[q.id] !== undefined;
                      const current = idx === currentQuestionIdx;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setCurrentQuestionIdx(idx)}
                          aria-label={`প্রশ্ন ${toBanglaDigits(idx + 1)} দেখুন`}
                          className={`h-10 cursor-pointer rounded-lg font-mono text-xs font-bold tabular-nums transition-all ${
                            current
                              ? 'bg-[#0B1120] text-white ring-2 ring-[#4F6DF5]'
                              : answered
                                ? 'border border-[#4F6DF5]/30 bg-[#4F6DF5]/15 text-[#4F6DF5]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {toBanglaDigits(idx + 1)}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-4 text-xs text-slate-500">
                    সাবমিট করার আগে সব উত্তর আরেকবার মিলিয়ে নিন।
                  </p>
                </div>
              </div>

              {/* Submission Confirmation Modal */}
              {confirmOpen && (
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="confirm-submit-title"
                  className="fixed inset-0 z-50 flex items-center justify-center p-4"
                >
                  <div
                    onClick={() => setConfirmOpen(false)}
                    className="fixed inset-0 bg-[#070B14]/60 backdrop-blur-sm"
                  />
                  <div className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#4F6DF5]" />
                      <div>
                        <h3 id="confirm-submit-title" className="font-display text-lg font-bold text-[#0B1120]">
                          পরীক্ষা সাবমিট করতে চান?
                        </h3>
                        <p className="mt-1.5 text-sm text-slate-600 tabular-nums">
                          আপনি {toBanglaDigits(activeExam.questions.length)}টি প্রশ্নের মধ্যে{' '}
                          {toBanglaDigits(answeredCount)}টির উত্তর দিয়েছেন। সাবমিট করলে তাৎক্ষণিক ডেমো
                          মূল্যায়ন দেখানো হবে।
                        </p>
                      </div>
                    </div>
                    <div className="mt-6 flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setConfirmOpen(false)}
                        className="h-10 cursor-pointer rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        ফিরে যান
                      </button>
                      <button
                        type="button"
                        onClick={handleConfirmSubmit}
                        className="h-10 cursor-pointer rounded-xl bg-[#4F6DF5] px-5 text-xs font-semibold text-white hover:bg-[#3B57E0]"
                      >
                        নিশ্চিত করুন
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {phase === 'submitted' && evaluation && (
            <div className="mt-6 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  ডেমো পরীক্ষা সম্পন্ন হয়েছে
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold text-[#0B1120]">
                  {activeExam.title}
                </h1>

                <div className="mt-6 grid grid-cols-2 gap-4 tabular-nums sm:grid-cols-4">
                  <div className="rounded-xl bg-[#F8FAFC] p-4">
                    <p className="text-xs text-slate-500">প্রাপ্ত নম্বর</p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#0B1120]">
                      {toBanglaDigits(evaluation.marksObtained)} /{' '}
                      {toBanglaDigits(evaluation.totalMarks)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] p-4">
                    <p className="text-xs text-slate-500">শতকরা হার</p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#4F6DF5]">
                      {toBanglaDigits(evaluation.percentage)}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] p-4">
                    <p className="text-xs text-slate-500">ডেমো গ্রেড</p>
                    <p className="mt-1 font-display text-2xl font-bold text-emerald-700">
                      {evaluation.grade}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] p-4">
                    <p className="text-xs text-slate-500">সঠিক / ভুল</p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#0B1120]">
                      {toBanglaDigits(evaluation.correctCount)} /{' '}
                      {toBanglaDigits(evaluation.incorrectCount)}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={startExamNow}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-[#0B1120] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#4F6DF5]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    আবার পরীক্ষা দিন
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPhase('directory');
                      setActiveExam(null);
                    }}
                    className="inline-flex h-10 cursor-pointer items-center rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    অন্যান্য পরীক্ষা দেখুন
                  </button>
                </div>
              </div>

              {/* Answer Key Breakdown */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="font-display text-lg font-bold text-[#0B1120]">
                  উত্তরপত্র ও ব্যাখ্যা
                </h2>
                <div className="mt-4 space-y-4">
                  {activeExam.questions.map((q, idx) => {
                    const userChoice = answers[q.id];
                    const isRight = userChoice === q.correctIndex;
                    return (
                      <div key={q.id} className="rounded-xl border border-slate-200 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-sm font-semibold text-[#0B1120]">
                            {toBanglaDigits(idx + 1)}. {q.question}
                          </p>
                          <span
                            className={`shrink-0 text-xs font-bold ${
                              isRight ? 'text-emerald-700' : 'text-rose-600'
                            }`}
                          >
                            {isRight
                              ? 'সঠিক'
                              : userChoice === undefined
                                ? 'উত্তর দেওয়া হয়নি'
                                : 'ভুল উত্তর'}
                          </span>
                        </div>
                        <p className="mt-2 text-xs text-slate-600">
                          <strong className="text-emerald-700">সঠিক উত্তর:</strong>{' '}
                          {q.options[q.correctIndex]}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">{q.explanation}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[75vh] bg-[#F8FAFC] pb-20">
      <section className="border-b border-slate-200 bg-white pb-12 pt-28 sm:pt-32">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4F6DF5]">
            Online Exam Portal (প্রদর্শনী মোড)
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">
            অনলাইন পরীক্ষা ও MCQ অনুশীলন
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            সময়নির্ধারিত MCQ পরীক্ষা দিয়ে নিজের প্রস্তুতি যাচাই করুন এবং সাবমিটের পরপরই তাৎক্ষণিক
            ব্যাখ্যা দেখে নিন।
          </p>

          <div
            role="tablist"
            aria-label="বিষয় অনুযায়ী পরীক্ষা ফিল্টার"
            className="mt-7 inline-flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1"
          >
            {EXAM_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`h-9 cursor-pointer rounded-lg px-3.5 text-xs font-semibold transition-all ${
                  selectedCategory === cat.key
                    ? 'bg-white text-[#0B1120] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1120]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1220px] space-y-12 px-4 pt-10 sm:px-6 lg:px-8">
        {/* চলমান পরীক্ষা */}
        <div>
          <h2 className="font-display text-xl font-bold text-[#0B1120]">চলমান পরীক্ষাসমূহ</h2>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            {availableExams.map((exam) => (
              <ExamCard key={exam.id} exam={exam} onStart={() => openInstructions(exam)} />
            ))}
            {availableExams.length === 0 && (
              <p className="text-sm text-slate-500">এই ক্যাটাগরিতে এখন কোনো চলমান পরীক্ষা নেই।</p>
            )}
          </div>
        </div>

        {/* প্র্যাকটিস টেস্ট */}
        <div>
          <h2 className="font-display text-xl font-bold text-[#0B1120]">অধ্যায়ভিত্তিক Practice Test</h2>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            {practiceExams.map((exam) => (
              <ExamCard key={exam.id} exam={exam} onStart={() => openInstructions(exam)} />
            ))}
            {practiceExams.length === 0 && (
              <p className="text-sm text-slate-500">এই ক্যাটাগরিতে কোনো প্র্যাকটিস টেস্ট নেই।</p>
            )}
          </div>
        </div>

        {/* আসন্ন পরীক্ষা */}
        <div>
          <h2 className="font-display text-xl font-bold text-[#0B1120]">আসন্ন পরীক্ষাসমূহ</h2>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            {upcomingExams.map((exam) => (
              <div
                key={exam.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 opacity-90"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#4F6DF5]">{exam.category}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-amber-700">
                      <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                      {exam.scheduledDate}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0B1120]">
                    {exam.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500 tabular-nums">
                    <span>সময়: {toBanglaDigits(exam.durationMinutes)} মিনিট</span>
                    <span>প্রশ্ন: {toBanglaDigits(exam.totalQuestions)}টি</span>
                    <span>নম্বর: {toBanglaDigits(exam.totalMarks)}</span>
                  </div>
                </div>
                <div className="mt-5">
                  <span className="inline-flex h-10 items-center rounded-xl bg-slate-100 px-4 text-xs font-semibold text-slate-500">
                    শীঘ্রই শুরু হবে
                  </span>
                </div>
              </div>
            ))}
            {upcomingExams.length === 0 && (
              <p className="text-sm text-slate-500">এই ক্যাটাগরিতে কোনো আসন্ন পরীক্ষা নেই।</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function ExamCard({ exam, onStart }: { exam: ExamItem; onStart: () => void }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#4F6DF5]/40 hover:shadow-md">
      <div>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#4F6DF5]">{exam.category}</span>
          <span className="font-medium text-emerald-700">
            {exam.status === 'available' ? 'অংশগ্রহণ করা যাবে (ডেমো)' : 'প্র্যাকটিস মোড'}
          </span>
        </div>
        <h3 className="mt-2 font-display text-lg font-bold text-[#0B1120]">{exam.title}</h3>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 tabular-nums">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {toBanglaDigits(exam.durationMinutes)} মিনিট
          </span>
          <span className="inline-flex items-center gap-1">
            <HelpCircle className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {toBanglaDigits(exam.totalQuestions)}টি প্রশ্ন
          </span>
          <span>মোট নম্বর: {toBanglaDigits(exam.totalMarks)}</span>
        </div>
      </div>

      <div className="mt-6">
        <button
          type="button"
          onClick={onStart}
          className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#4F6DF5] px-5 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#3B57E0] active:scale-[0.98]"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          পরীক্ষা শুরু করুন
        </button>
      </div>
    </div>
  );
}
