import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Clock, Star, Users } from 'lucide-react';
import { type Course } from '../config/siteData';
import {
  calculateDiscountPercentage,
  formatBanglaPrice,
  toBanglaDigits,
} from '../utils/edtechLogic';
import { Tilt3DCard } from './Tilt3DCard';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const [imgError, setImgError] = useState(false);
  const discountPct = calculateDiscountPercentage(
    course.originalPrice,
    course.discountedPrice
  );

  return (
    <Tilt3DCard className="h-full" maxTilt={4}>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#4F6DF5]/45 hover:shadow-[0_20px_42px_-14px_rgba(15,23,42,0.16)]">
        {/* 16:9 Course Cover Image */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
          {!imgError ? (
            <img
              src={course.thumbnail}
              alt={course.title}
              loading="lazy"
              onError={() => setImgError(true)}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1120] to-[#1E3A8A] p-4 text-center text-white">
              <BookOpen className="mb-2 h-8 w-8 text-[#4F6DF5]" aria-hidden="true" />
              <span className="font-display text-sm font-semibold">{course.title}</span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/35 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
        </div>

        {/* Card Content */}
        <div className="flex flex-1 flex-col p-5">
          {/* Clean Unboxed Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-[#4F6DF5]">{course.category}</span>
              <span aria-hidden="true">·</span>
              <span>{course.batchLabel}</span>
              {course.badge && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-emerald-700">{course.badge}</span>
                </>
              )}
            </div>
            <div className="flex items-center gap-1 text-slate-700 tabular-nums">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span className="font-semibold">{toBanglaDigits(course.rating.toFixed(1))}</span>
            </div>
          </div>

          {/* Title with Stretched Link */}
          <h3 className="mt-2 font-display text-[17px] font-bold leading-snug text-[#0B1120] transition-colors group-hover:text-[#4F6DF5]">
            <Link
              to={`/courses/${course.slug}`}
              className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none"
            >
              {course.title}
            </Link>
          </h3>

          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {course.shortDescription}
          </p>

          {/* Instructor & Stats */}
          <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500 tabular-nums">
            <div className="font-semibold text-slate-700">{course.instructorName}</div>
            <div className="flex items-center gap-2.5 whitespace-nowrap">
              <span className="inline-flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {toBanglaDigits(course.lessonsCount)} ক্লাস
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {course.duration}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {toBanglaDigits(course.enrolledCount)}+
              </span>
            </div>
          </div>

          {/* Pricing + Buttons */}
          <div className="mt-auto pt-4">
            <div className="flex items-baseline justify-between gap-2 pb-3.5">
              <div className="flex items-baseline gap-2 tabular-nums">
                <span className="font-display text-xl font-bold text-[#0B1120]">
                  {formatBanglaPrice(course.discountedPrice)}
                </span>
                {course.originalPrice > course.discountedPrice && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatBanglaPrice(course.originalPrice)}
                  </span>
                )}
              </div>
              {discountPct > 0 && (
                <span className="text-xs font-semibold text-emerald-700 tabular-nums">
                  {toBanglaDigits(discountPct)}% ছাড়
                </span>
              )}
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-2.5">
              <Link
                to={`/courses/${course.slug}`}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-all duration-150 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.97] whitespace-nowrap"
              >
                বিস্তারিত দেখুন
              </Link>
              <Link
                to={`/courses/${course.slug}#enroll`}
                className="group/btn inline-flex h-10 items-center justify-center gap-1 rounded-xl bg-[#4F6DF5] px-3 text-xs font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#3B57E0] hover:shadow-[0_6px_16px_rgba(79,109,245,0.35)] active:scale-[0.97] whitespace-nowrap"
              >
                <span>ভর্তি হোন</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </Tilt3DCard>
  );
}
