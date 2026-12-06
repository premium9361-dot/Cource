import { X } from 'lucide-react';
import { BRAND_INFO } from '../config/siteData';
import { usePlatform } from '../context/PlatformContext';

export function LegalModal() {
  const { legalDoc, closeLegalDoc } = usePlatform();

  if (!legalDoc) return null;

  const isPrivacy = legalDoc.type === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={closeLegalDoc}
        className="fixed inset-0 bg-[#070B14]/65 backdrop-blur-sm"
      />
      <div className="relative z-10 w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 id="legal-modal-title" className="font-display text-lg font-bold text-[#0B1120]">
            {isPrivacy ? 'গোপনীয়তা নীতি (নমুনা)' : 'শর্তাবলী (নমুনা)'}
          </h2>
          <button
            type="button"
            onClick={closeLegalDoc}
            aria-label="বন্ধ করুন"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
          {isPrivacy ? (
            <>
              <p>
                {BRAND_INFO.name} ({BRAND_INFO.location}) শিক্ষার্থীদের তথ্যের গোপনীয়তাকে সর্বোচ্চ
                গুরুত্ব দেয়। বর্তমান প্রদর্শনী সংস্করণে কোনো ব্যক্তিগত তথ্য বা পেমেন্ট তথ্য সার্ভারে
                সংরক্ষণ করা হয় না।
              </p>
              <p>
                বিস্তারিত তথ্যের জন্য যোগাযোগ করুন: {BRAND_INFO.email} অথবা{' '}
                {BRAND_INFO.phoneDisplay}।
              </p>
            </>
          ) : (
            <>
              <p>
                কোর্সের সব ক্লাস ও লেকচার শিট কেবল নিবন্ধিত শিক্ষার্থীদের ব্যক্তিগত অধ্যয়নের জন্য
                প্রযোজ্য। অনুমোদন ছাড়া বাণিজ্যিকভাবে বিতরণ করা যাবে না।
              </p>
              <p>
                কোর্সের চূড়ান্ত ফি, ব্যাচ সময়সূচি এবং ভর্তির নিয়মাবলি অফিশিয়াল চ্যানেল থেকে নিশ্চিত
                করা হয়।
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={closeLegalDoc}
            className="h-10 rounded-xl bg-[#0B1120] px-5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
}
