import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpDown, RotateCcw, Search } from 'lucide-react';
import { BRAND_INFO, COURSE_CATEGORIES, COURSES } from '../config/siteData';
import { CourseCard } from '../components/CourseCard';
import {
  filterAndSortCourses,
  toBanglaDigits,
  type CourseSortOption,
} from '../utils/edtechLogic';

const SUBJECT_FILTERS = [
  { key: 'All', label: 'সব বিষয়' },
  { key: 'English', label: 'English' },
  { key: 'Bangla', label: 'Bangla' },
  { key: 'Biology', label: 'Biology' },
  { key: 'ICT', label: 'ICT' },
  { key: 'Physics', label: 'Physics' },
] as const;

export function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMarketCat = searchParams.get('category') || 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMarketCategory, setSelectedMarketCategory] = useState<string>(initialMarketCat);
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [sortBy, setSortBy] = useState<CourseSortOption>('featured');

  useEffect(() => {
    document.title = `কোর্সসমূহ — ${BRAND_INFO.name}`;
  }, []);

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    setSelectedMarketCategory(paramCat);
  }, [searchParams]);

  const handleMarketCategoryChange = (slug: string) => {
    setSelectedMarketCategory(slug);
    if (slug === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
  };

  const filteredCourses = useMemo(
    () =>
      filterAndSortCourses(COURSES, {
        searchQuery,
        category: selectedSubject,
        marketCategory: selectedMarketCategory,
        sortBy,
      }),
    [searchQuery, selectedSubject, selectedMarketCategory, sortBy]
  );

  const handleReset = () => {
    setSearchQuery('');
    setSelectedSubject('All');
    setSelectedMarketCategory('all');
    setSearchParams({});
    setSortBy('featured');
  };

  return (
    <div className="min-h-[75vh] bg-[#F8FAFC] pb-20">
      <section className="border-b border-slate-200 bg-white pb-12 pt-28 sm:pt-32">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4F6DF5]">
            Course Marketplace
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">
            সকল একাডেমিক কোর্স
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            আপনার প্রয়োজনীয় বিষয় বা ক্যাটাগরি নির্বাচন করুন এবং বিস্তারিত সিলেবাস ও ফি দেখতে যেকোনো
            কোর্সে ক্লিক করুন।
          </p>

          {/* 5 Requested Category Filter Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleMarketCategoryChange('all')}
              className={`h-9 rounded-xl px-3.5 text-xs font-semibold transition-all cursor-pointer ${
                selectedMarketCategory === 'all'
                  ? 'bg-[#0B1120] text-white'
                  : 'border border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#4F6DF5]/40'
              }`}
            >
              সব ক্যাটাগরি
            </button>
            {COURSE_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleMarketCategoryChange(cat.slug)}
                className={`h-9 rounded-xl px-3.5 text-xs font-semibold transition-all cursor-pointer ${
                  selectedMarketCategory === cat.slug
                    ? 'bg-[#4F6DF5] text-white shadow-sm'
                    : 'border border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#4F6DF5]/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search, Subject Tabs & Sort */}
          <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="কোর্স, বিষয় বা শিক্ষকের নাম খুঁজুন..."
                aria-label="কোর্স খুঁজুন"
                className="h-11 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-10 pr-4 text-sm text-[#0B1120] outline-none transition-colors focus:border-[#4F6DF5] focus:bg-white focus:ring-2 focus:ring-[#4F6DF5]/15"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="বিষয় অনুযায়ী ফিল্টার"
                className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1"
              >
                {SUBJECT_FILTERS.map((subj) => (
                  <button
                    key={subj.key}
                    type="button"
                    role="tab"
                    aria-selected={selectedSubject === subj.key}
                    onClick={() => setSelectedSubject(subj.key)}
                    className={`h-9 rounded-lg px-3 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      selectedSubject === subj.key
                        ? 'bg-white text-[#0B1120] shadow-sm'
                        : 'text-slate-600 hover:text-[#0B1120]'
                    }`}
                  >
                    {subj.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <label htmlFor="course-sort" className="sr-only">
                  সাজান
                </label>
                <select
                  id="course-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as CourseSortOption)}
                  className="h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 outline-none focus:border-[#4F6DF5]"
                >
                  <option value="featured">জনপ্রিয় অনুযায়ী</option>
                  <option value="popular">সর্বাধিক শিক্ষার্থী</option>
                  <option value="rating">সেরা রেটিং</option>
                  <option value="price-low">মূল্য: কম থেকে বেশি</option>
                  <option value="price-high">মূল্য: বেশি থেকে কম</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1220px] px-4 pt-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between text-xs font-medium text-slate-500">
          <span className="tabular-nums">
            মোট {toBanglaDigits(COURSES.length)}টি কোর্সের মধ্যে {toBanglaDigits(filteredCourses.length)}টি প্রদর্শিত হচ্ছে
          </span>
          {(searchQuery || selectedSubject !== 'All' || selectedMarketCategory !== 'all' || sortBy !== 'featured') && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 font-semibold text-[#4F6DF5] hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              ফিল্টার রিসেট করুন
            </button>
          )}
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <h2 className="font-display text-xl font-bold text-[#0B1120]">
              এই ক্যাটাগরিতে নতুন কোর্স শীঘ্রই যুক্ত হচ্ছে
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              আপনার পছন্দের কোর্সটি খুঁজতে ফিল্টার রিসেট করে আমাদের চলমান কোর্সগুলো দেখুন।
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-[#4F6DF5] px-5 text-sm font-semibold text-white hover:bg-[#3B57E0] cursor-pointer"
            >
              সব কোর্স দেখুন
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
