import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, CheckCircle2, MapPin } from 'lucide-react';
import { BRAND_INFO, COURSES, INSTRUCTORS } from '../config/siteData';
import { CourseCard } from '../components/CourseCard';

export function InstructorDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const instructor = INSTRUCTORS.find((inst) => inst.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (instructor) {
      document.title = `${instructor.name} — ইন্সট্রাক্টর · ${BRAND_INFO.name}`;
    }
  }, [instructor]);

  if (!instructor) {
    return (
      <div className="mx-auto max-w-[1220px] px-4 pb-20 pt-32 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-[#0B1120]">ইন্সট্রাক্টর পাওয়া যায়নি</h1>
        <p className="mt-2 text-sm text-slate-600">
          অনুরোধকৃত শিক্ষকের প্রোফাইলটি আমাদের তালিকায় পাওয়া যায়নি।
        </p>
        <Link
          to="/instructors"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#4F6DF5] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#3B57E0]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          সকল ইন্সট্রাক্টর দেখুন
        </Link>
      </div>
    );
  }

  const taughtCourses = COURSES.filter((c) => c.instructorSlug === instructor.slug);

  return (
    <div className="min-h-[75vh] bg-[#F8FAFC] pb-20">
      <section className="bg-[#070B14] pb-14 pt-28 text-white sm:pt-32">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <Link
            to="/instructors"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            সকল ইন্সট্রাক্টর
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
                <img
                  src={instructor.avatarImage}
                  alt={instructor.name}
                  className={`h-full w-full object-cover ${instructor.avatarPosition || 'object-top'}`}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="space-y-4 md:col-span-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#7B93FF]">
                <span>{instructor.experienceLabel}</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="inline-flex items-center gap-1 text-slate-300">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {instructor.location}
                </span>
              </div>

              <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
                {instructor.name}
              </h1>
              <p className="text-base font-medium text-slate-300">{instructor.designation}</p>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                {instructor.fullBio}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-200">
                {instructor.expertise.map((area) => (
                  <span key={area} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#4F6DF5]" aria-hidden="true" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1220px] px-4 pt-12 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-[#4F6DF5]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#0B1120]">
            {instructor.displayName}-এর কোর্সসমূহ
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {taughtCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </div>
  );
}
