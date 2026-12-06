import { useEffect } from 'react';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { BRAND_INFO, RESULTS_PORTALS } from '../config/siteData';

export function ResultsPage() {
  useEffect(() => {
    document.title = `ফলাফল — ${BRAND_INFO.name}`;
  }, []);

  return (
    <div className="min-h-[78vh] bg-[#F8FAFC] pb-24">
      <section className="border-b border-slate-200 bg-white pb-12 pt-28 sm:pt-32">
        <div className="mx-auto max-w-[1000px] px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto inline-flex items-center gap-2 rounded-xl bg-[#4F6DF5]/10 px-3.5 py-1.5 text-xs font-semibold text-[#4F6DF5]">
            <Award className="h-4 w-4" aria-hidden="true" />
            অফিসিয়াল বোর্ড ফলাফল পোর্টাল
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">
            শিক্ষা বোর্ডের পরীক্ষার ফলাফল দেখুন
          </h1>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            নিচের যেকোনো একটি অফিশিয়াল ওয়েবসাইটে ক্লিক করে সরাসরি বাংলাদেশের শিক্ষা বোর্ডের
            ফলাফল জানতে পারবেন।
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[880px] px-4 pt-12 sm:px-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {RESULTS_PORTALS.map((portal, index) => {
            const isPrimary = index === 0;
            return (
              <a
                key={portal.id}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col justify-between rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl active:scale-[0.99] ${
                  isPrimary
                    ? 'border-[#4F6DF5]/25 bg-gradient-to-br from-[#0B1120] to-[#131E3A] text-white shadow-lg shadow-[#0B1120]/10'
                    : 'border-slate-200 bg-white text-[#0B1120] shadow-sm hover:border-[#4F6DF5]/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                        isPrimary
                          ? 'bg-[#4F6DF5]/20 text-[#8FA5FF]'
                          : 'bg-[#4F6DF5]/10 text-[#4F6DF5]'
                      }`}
                    >
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <ExternalLink
                      className={`h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isPrimary ? 'text-slate-300' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h2 className="mt-6 font-display text-2xl font-bold tracking-tight">
                    {portal.title}
                  </h2>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isPrimary ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {portal.description}
                  </p>
                </div>

                <div className="mt-8">
                  <span
                    className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors ${
                      isPrimary
                        ? 'bg-[#4F6DF5] text-white group-hover:bg-[#3B57E0]'
                        : 'bg-[#0B1120] text-white group-hover:bg-[#4F6DF5]'
                    }`}
                  >
                    ফলাফল দেখতে ক্লিক করুন
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
