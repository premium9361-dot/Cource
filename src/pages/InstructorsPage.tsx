import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, MapPin } from 'lucide-react';
import { BRAND_INFO, COURSES, INSTRUCTORS } from '../config/siteData';
import { toBanglaDigits } from '../utils/edtechLogic';

export function InstructorsPage() {
  useEffect(() => {
    document.title = `ইন্সট্রাক্টর — ${BRAND_INFO.name}`;
  }, []);

  return (
    <div className="min-h-[75vh] bg-[#F8FAFC] pb-20">
      <section className="border-b border-slate-200 bg-white pb-12 pt-28 sm:pt-32">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4F6DF5]">
            Subject Mentors
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">
            আমাদের শিক্ষকবৃন্দ
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {BRAND_INFO.location}-এ {BRAND_INFO.name}-এর English, Bangla, Biology, ICT এবং Physics
            বিভাগের অভিজ্ঞ মেন্টরদের সাথে পরিচিত হোন।
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1220px] px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {INSTRUCTORS.map((inst) => {
            const taughtCourses = COURSES.filter((c) => c.instructorSlug === inst.slug);
            return (
              <article
                key={inst.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4F6DF5]/40 hover:shadow-lg sm:flex-row"
              >
                <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-900 sm:aspect-auto sm:w-56">
                  <img
                    src={inst.avatarImage}
                    alt={`${inst.name} — ${inst.designation}`}
                    className={`h-full w-full object-cover ${inst.avatarPosition || 'object-top'}`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#4F6DF5]">{inst.experienceLabel}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {inst.location}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-display text-xl font-bold text-[#0B1120]">
                    {inst.name}
                  </h2>
                  <p className="text-xs font-medium text-slate-500">{inst.designation}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{inst.shortBio}</p>

                  <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                    <p>
                      <span className="font-semibold text-slate-800">দক্ষতা:</span>{' '}
                      {inst.expertise.join(' · ')}
                    </p>
                    <p className="inline-flex items-center gap-1.5 font-medium text-slate-700 tabular-nums">
                      <BookOpen className="h-3.5 w-3.5 text-[#4F6DF5]" aria-hidden="true" />
                      {toBanglaDigits(taughtCourses.length)}টি চলমান কোর্স
                    </p>
                  </div>

                  <div className="mt-auto pt-5">
                    <Link
                      to={`/instructors/${inst.slug}`}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#0B1120] px-4 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#4F6DF5] active:scale-[0.98]"
                    >
                      প্রোফাইল দেখুন
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
