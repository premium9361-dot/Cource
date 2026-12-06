export interface CourseModule {
  id: string;
  title: string;
  duration: string;
  lessons: {
    id: string;
    title: string;
    duration: string;
    isPreview?: boolean;
  }[];
}

export interface CourseReview {
  id: string;
  studentName: string;
  batch: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CourseFAQ {
  question: string;
  answer: string;
}

export type MarketCategorySlug =
  | 'academic'
  | 'admission'
  | 'mathematics'
  | 'science-physics'
  | 'technology';

export interface CourseCategoryItem {
  slug: MarketCategorySlug;
  label: string;
  iconKey: 'academic' | 'admission' | 'math' | 'science' | 'tech';
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  overview: string;
  thumbnail: string;
  /** আপনার কোর্সের ডেমো ভিডিও লিংক (YouTube / Vimeo / MP4) এখানে দিন */
  demoVideoUrl: string;
  category: 'Bangla' | 'English' | 'Biology' | 'ICT' | 'Physics';
  marketCategories: MarketCategorySlug[];
  batchLabel: string;
  instructorSlug: string;
  instructorName: string;
  lessonsCount: number;
  duration: string;
  enrolledCount: number;
  /** Editable placeholder pricing (সর্বনিম্ন ৳১,০০০ এর উপরে সেট করা) */
  originalPrice: number;
  discountedPrice: number;
  rating: number;
  reviewsCount: number;
  badge?: 'জনপ্রিয়' | 'নতুন' | 'সেরা কোর্স';
  featured: boolean;
  whatYouWillLearn: string[];
  requirements: string[];
  whoShouldEnroll: string[];
  benefits: string[];
  curriculum: CourseModule[];
  faqs: CourseFAQ[];
  reviews: CourseReview[];
}

export interface Instructor {
  id: string;
  slug: string;
  name: string;
  displayName: string;
  designation: string;
  expertise: string[];
  shortBio: string;
  fullBio: string;
  avatarImage: string;
  avatarPosition?: string;
  experienceLabel: string;
  location: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  description: string;
  active: boolean;
}

export interface Testimonial {
  id: string;
  studentName: string;
  initials: string;
  courseName: string;
  review: string;
  rating: number;
  batch: string;
}

export interface ExamQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamItem {
  id: string;
  title: string;
  category: 'SSC English' | 'SSC Bangla' | 'SSC Science' | 'SSC ICT';
  status: 'available' | 'upcoming' | 'practice';
  durationMinutes: number;
  totalQuestions: number;
  totalMarks: number;
  scheduledDate?: string;
  instructions: string[];
  questions: ExamQuestion[];
}

export interface ResultPortalLink {
  id: string;
  title: string;
  description: string;
  url: string;
}

export const BRAND_INFO = {
  name: "Shopon's Classroom",
  tagline: 'স্বপ্ন বড়, শেখা শুরু হোক এখানেই',
  location: 'রাজশাহী, বাংলাদেশ',
  logoUrl: '/assets/logo-transparent.png',
  teamCutoutUrl: '/assets/team-cutout-7.png',
  heroBackgroundUrl: '/assets/aistudio/Gemini_Generated_Image_9l1z739l1z739l1z_740f84f5.jpg',
  teamBannerPrimary: '/assets/aistudio/Gemini_Generated_Image_95olpr95olpr95ol_c0036a39.jpg',
  teamBannerSecondary: '/assets/aistudio/Gemini_Generated_Image_vi9dmevi9dmevi9d_e8df5a0f.jpg',
  email: 'shoponshahariya4@gmail.com',
  phone: '+8801336437460',
  phoneDisplay: '+880 1336-437460',
  whatsappUrl: 'https://wa.me/8801336437460',
  facebookUrl: 'https://www.facebook.com/Shoponsclassroom/',
  youtubeLabel: "Shopon's Classroom",
  youtubeUrl: 'https://www.youtube.com/@ShoponsClassroom',
  messengerUrl: 'https://m.me/Shoponsclassroom',
  currencySymbol: '৳',
};

export const COURSE_CATEGORIES: CourseCategoryItem[] = [
  { slug: 'academic', label: 'একাডেমিক কোর্স', iconKey: 'academic' },
  { slug: 'admission', label: 'Admission কোর্স', iconKey: 'admission' },
  { slug: 'mathematics', label: 'Mathematics', iconKey: 'math' },
  { slug: 'science-physics', label: 'Science & Physics', iconKey: 'science' },
  { slug: 'technology', label: 'Technology', iconKey: 'tech' },
];

export const INSTRUCTORS: Instructor[] = [
  {
    id: 'inst-shopon',
    slug: 'shopon-shariar',
    name: 'Shopon Shariar',
    displayName: 'Shopon Vaiya',
    designation: 'প্রতিষ্ঠাতা ও English মেন্টর',
    expertise: ['English 1st Paper', 'English 2nd Paper', 'Board Exam Strategy'],
    shortBio:
      'সহজ নিয়মে English গ্রামার, রাইটিং ও বোর্ড পরীক্ষার কমন সাজেশন নিয়ে নিয়মিত দিকনির্দেশনা দেন।',
    fullBio:
      'সম্পাদনাযোগ্য পরিচিতি: Shopon Shariar রাজশাহী থেকে Shopon’s Classroom পরিচালনা করছেন। SSC শিক্ষার্থীদের English 1st এবং 2nd Paper-এর কঠিন বিষয়গুলো সহজ উদাহরণের মাধ্যমে আয়ত্ত করতে সহায়তা করেন।',
    avatarImage: '/assets/aistudio/Gemini_Generated_Image_vi9dmevi9dmevi9d_e8df5a0f.jpg',
    avatarPosition: 'object-center',
    experienceLabel: 'Founder · English',
    location: 'রাজশাহী, বাংলাদেশ',
  },
  {
    id: 'inst-sinha',
    slug: 'sinha-kabir',
    name: 'Sinha Kabir',
    displayName: 'Sinha Mam',
    designation: 'Bangla ও Biology ইন্সট্রাক্টর',
    expertise: ['Bangla ২য় পত্র', 'SSC Biology', 'CQ ও MCQ প্রস্তুতি'],
    shortBio:
      'Bangla ২য় পত্র ও Biology-এর জটিল অধ্যায়গুলো সহজ চিত্র ও বোর্ড প্রশ্নের মাধ্যমে বুঝিয়ে দেন।',
    fullBio:
      'সম্পাদনাযোগ্য পরিচিতি: Sinha Kabir SSC শিক্ষার্থীদের জন্য বাংলা ২য় পত্র ও জীববিজ্ঞান পড়ান। Basic ধারণা থেকে শুরু করে MCQ, CQ এবং SQ সমাধান পর্যন্ত ধাপে ধাপে শেখান।',
    avatarImage: '/assets/aistudio/Gemini_Generated_Image_adr5btadr5btadr5_66a5ed51.jpg',
    avatarPosition: 'object-right-top',
    experienceLabel: 'Bangla ও Biology',
    location: 'রাজশাহী, বাংলাদেশ',
  },
  {
    id: 'inst-rafsan',
    slug: 'rafsan-vaiya',
    name: 'Rafsan Vaiya',
    displayName: 'Rafsan Vaiya',
    designation: 'ICT ও Technology ইন্সট্রাক্টর',
    expertise: ['SSC ICT', 'Technology Basics', 'MCQ ও CQ সমাধান'],
    shortBio:
      'বাস্তব উদাহরণের মাধ্যমে SSC ICT অধ্যায়গুলো সহজে ও পরীক্ষা-উপযোগী করে উপস্থাপন করেন।',
    fullBio:
      'সম্পাদনাযোগ্য পরিচিতি: Rafsan Vaiya SSC 2027/28 শিক্ষার্থীদের জন্য ICT কোর্স পরিচালনা করেন, যেখানে পাঠ্যবইয়ের প্রতিটি গুরুত্বপূর্ণ তথ্য ও MCQ/CQ কৌশল স্পষ্টভাবে শেখানো হয়।',
    avatarImage: '/assets/aistudio/Gemini_Generated_Image_dc3ucldc3ucldc3u_00449549.jpg',
    avatarPosition: 'object-right-top',
    experienceLabel: 'ICT ও Technology',
    location: 'রাজশাহী, বাংলাদেশ',
  },
  {
    id: 'inst-rupam',
    slug: 'rupam-khan',
    name: 'Rupam Khan',
    displayName: 'Rupam Khan',
    designation: 'Physics ইন্সট্রাক্টর',
    expertise: ['SSC Physics', 'শব্দ ও তরঙ্গ', 'গাণিতিক সমস্যা সমাধান'],
    shortBio:
      'Physics-এর সূত্র ও গাণিতিক সমস্যা সহজ ধাপে সমাধান করে পরীক্ষার ভীতি দূর করেন।',
    fullBio:
      'সম্পাদনাযোগ্য পরিচিতি: Rupam Khan SSC Physics-এর শব্দ ও তরঙ্গসহ গুরুত্বপূর্ণ অধ্যায়গুলোর Basic, CQ, MCQ ও SQ সমাধান সহজভাবে উপস্থাপন করেন।',
    avatarImage: '/assets/aistudio/Gemini_Generated_Image_zbsryfzbsryfzbsr_66d84645.jpg',
    avatarPosition: 'object-left-top',
    experienceLabel: 'Science & Physics',
    location: 'রাজশাহী, বাংলাদেশ',
  },
];

export const COURSES: Course[] = [
  {
    id: 'course-eng-2',
    slug: 'ssc-2027-english-2nd-paper-pre-test',
    title: 'SSC 2027 English 2nd Paper — Pre-Test Suggestion',
    subtitle: '১০০ নাম্বারের কমন সাজেশন ও গ্রামার ফাউন্ডেশন',
    shortDescription:
      'SSC 2027 শিক্ষার্থীদের জন্য গোছানো English 2nd Paper গ্রামার, রাইটিং ও ১০০ নাম্বারের কমন সাজেশন।',
    overview:
      'সম্পাদনাযোগ্য পরিচিতি: এই কোর্সে Pre-Test পরীক্ষার আগে English 2nd Paper-এর সব গুরুত্বপূর্ণ গ্রামার টপিক ও রাইটিং ফরম্যাট সহজভাবে ধাপে ধাপে শেখানো হয়েছে।',
    thumbnail: '/assets/aistudio/Gemini_Generated_Image_kkuif7kkuif7kkui_bbe55926.jpg',
    demoVideoUrl: '',
    category: 'English',
    marketCategories: ['academic'],
    batchLabel: 'SSC 2027',
    instructorSlug: 'shopon-shariar',
    instructorName: 'Shopon Vaiya',
    lessonsCount: 24,
    duration: '১৪ ঘণ্টা ৩০ মিনিট',
    enrolledCount: 420,
    originalPrice: 2000,
    discountedPrice: 1500,
    rating: 4.9,
    reviewsCount: 68,
    badge: 'সেরা কোর্স',
    featured: true,
    whatYouWillLearn: [
      'English 2nd Paper-এর সব মৌলিক গ্রামার নিয়ম ও প্রয়োগ',
      'Transformation, Narration ও Connectors সহজ সমাধান কৌশল',
      'Letter, Email, CV ও Paragraph লেখার নির্ভুল ফরম্যাট',
      '১০০ নাম্বারের Pre-Test পরীক্ষার পূর্ণাঙ্গ সাজেশন ও টাইম ম্যানেজমেন্ট',
    ],
    requirements: [
      'SSC 2027 শিক্ষার্থী অথবা ইংরেজি গ্রামারে আগ্রহী',
      'নিয়মিত অনুশীলনের জন্য খাতা ও কলম',
    ],
    whoShouldEnroll: [
      'যারা Pre-Test পরীক্ষায় English 2nd Paper-এ ভালো নম্বর তুলতে চায়',
      'যাদের গ্রামার বেসিক ও রাইটিং অংশ আরও শক্তিশালী করা প্রয়োজন',
    ],
    benefits: [
      'গোছানো লেকচার শিট ও গ্রামার চেকলিস্ট',
      'বোর্ড পরীক্ষার ধরন অনুযায়ী প্র্যাকটিস প্রশ্ন',
      'সরাসরি মেন্টর সাপোর্ট',
    ],
    curriculum: [
      {
        id: 'm1',
        title: 'মডিউল ০১: Core Grammar ও Cloze Test',
        duration: '৪ ঘণ্টা ১৫ মিনিট',
        lessons: [
          { id: 'l1', title: 'Gap Filling ও Preposition ব্যবহারের কৌশল', duration: '৪২ মিনিট', isPreview: true },
          { id: 'l2', title: 'Right Form of Verbs — বোর্ড প্যাটার্ন', duration: '৫৫ মিনিট' },
          { id: 'l3', title: 'Substitution Table ও Article অনুশীলন', duration: '৪৮ মিনিট' },
        ],
      },
      {
        id: 'm2',
        title: 'মডিউল ০২: Transformation, Narration ও Tag Questions',
        duration: '৫ ঘণ্টা ২০ মিনিট',
        lessons: [
          { id: 'l4', title: 'Changing Sentences: Simple, Complex ও Compound', duration: '৬৫ মিনিট' },
          { id: 'l5', title: 'Passage Narration সমাধানের সহজ নিয়ম', duration: '৫৮ মিনিট' },
          { id: 'l6', title: 'Suffix-Prefix, Tag Questions ও Connectors', duration: '৫২ মিনিট' },
        ],
      },
      {
        id: 'm3',
        title: 'মডিউল ০৩: ১০০ নাম্বারের Pre-Test সাজেশন ও রাইটিং',
        duration: '৪ ঘণ্টা ৫৫ মিনিট',
        lessons: [
          { id: 'l7', title: 'CV, Formal Letter ও Email ফরম্যাট', duration: '৫০ মিনিট' },
          { id: 'l8', title: 'Paragraph ও Composition লেখার কৌশল', duration: '৬২ মিনিট' },
          { id: 'l9', title: 'পূর্ণাঙ্গ ১০০ নাম্বার মডেল প্রশ্ন সমাধান', duration: '৭০ মিনিট' },
        ],
      },
    ],
    faqs: [
      {
        question: 'দুর্বল শিক্ষার্থীরাও কি এই কোর্স থেকে উপকৃত হবে?',
        answer: 'হ্যাঁ, প্রতিটি ক্লাস একদম বেসিক থেকে শুরু করে পরীক্ষার প্রশ্ন সমাধান পর্যন্ত সাজানো।',
      },
      {
        question: 'ক্লাসগুলো কতদিন পর্যন্ত দেখা যাবে?',
        answer: 'SSC 2027 বোর্ড পরীক্ষা শেষ হওয়া পর্যন্ত সব ক্লাস ও শিট অ্যাক্সেস থাকবে।',
      },
    ],
    reviews: [
      {
        id: 'r1',
        studentName: 'তানভীর আহমেদ (নমুনা রিভিউ)',
        batch: 'SSC 2027',
        rating: 5,
        comment: 'নমুনা রিভিউ: Narration আর Transformation-এর ক্লাসগুলো অনেক সহজ লেগেছে।',
        date: 'নমুনা তথ্য',
      },
    ],
  },
  {
    id: 'course-eng-1',
    slug: 'ssc-2027-english-1st-paper-final-suggestion',
    title: 'SSC 2027 English 1st Paper — Test Exam Suggestion',
    subtitle: 'ইংরেজি ১ম পত্র কমন সাজেশন ও প্যাসেজ বিশ্লেষণ',
    shortDescription:
      'Seen ও Unseen Passage, Rearranging এবং Writing অংশের Test Exam ভিত্তিক পূর্ণাঙ্গ প্রস্তুতি।',
    overview:
      'সম্পাদনাযোগ্য পরিচিতি: Test পরীক্ষার জন্য English 1st Paper-এর Reading এবং Writing উভয় অংশের গুরুত্বপূর্ণ প্রশ্ন ও লেখার কৌশল এখানে শেখানো হয়েছে।',
    thumbnail: '/assets/aistudio/Gemini_Generated_Image_t3bo5jt3bo5jt3bo_92b36388.jpg',
    demoVideoUrl: '',
    category: 'English',
    marketCategories: ['academic'],
    batchLabel: 'SSC 2027',
    instructorSlug: 'shopon-shariar',
    instructorName: 'Shopon Vaiya',
    lessonsCount: 20,
    duration: '১২ ঘণ্টা',
    enrolledCount: 385,
    originalPrice: 1800,
    discountedPrice: 1350,
    rating: 4.9,
    reviewsCount: 54,
    badge: 'জনপ্রিয়',
    featured: true,
    whatYouWillLearn: [
      'Seen ও Unseen Passage থেকে দ্রুত উত্তর খুঁজে বের করার নিয়ম',
      'Information Transfer ও Rearranging সমাধানের কৌশল',
      'Graph, Chart, Story ও Dialogue লেখার সহজ কাঠামো',
      'Test পরীক্ষার চূড়ান্ত কমন সাজেশন রিভিশন',
    ],
    requirements: [
      'SSC English For Today মূল পাঠ্যবই',
      'নিয়মিত প্যাসেজ অনুশীলন',
    ],
    whoShouldEnroll: [
      'SSC 2027 পরীক্ষার্থী যারা Test Exam-এ ভালো ফলাফল চায়',
      'যারা ইংরেজি প্যাসেজ ও ফ্রি-হ্যান্ড রাইটিং সহজ করতে চায়',
    ],
    benefits: [
      'ইউনিটভিত্তিক শব্দার্থ ও প্যাসেজ সারাংশ',
      'নমুনা Writing গাইডলাইন',
      'অনলাইন MCQ ও অনুশীলন সহায়তা',
    ],
    curriculum: [
      {
        id: 'm1',
        title: 'মডিউল ০১: Seen Passage ও MCQ প্রস্তুতি',
        duration: '৪ ঘণ্টা ১০ মিনিট',
        lessons: [
          { id: 'l1', title: 'গুরুত্বপূর্ণ পাঠ্যবই ইউনিট ও প্রশ্নোত্তর', duration: '৪৮ মিনিট', isPreview: true },
          { id: 'l2', title: 'Open-Ended প্রশ্ন লেখার সঠিক নিয়ম', duration: '৫০ মিনিট' },
        ],
      },
      {
        id: 'm2',
        title: 'মডিউল ০২: Unseen Passage, Matching ও Rearranging',
        duration: '৩ ঘণ্টা ৫০ মিনিট',
        lessons: [
          { id: 'l3', title: 'Information Transfer ও Summary লেখার কৌশল', duration: '৫২ মিনিট' },
          { id: 'l4', title: 'Rearranging দ্রুত সমাধানের পদ্ধতি', duration: '৪৫ মিনিট' },
        ],
      },
      {
        id: 'm3',
        title: 'মডিউল ০৩: Writing Part ও Final সাজেশন',
        duration: '৪ ঘণ্টা',
        lessons: [
          { id: 'l5', title: 'Graph/Chart ও Completing Story ফরম্যাট', duration: '৬০ মিনিট' },
          { id: 'l6', title: 'Test Exam চূড়ান্ত সাজেশন রিভিশন', duration: '৫৮ মিনিট' },
        ],
      },
    ],
    faqs: [
      {
        question: 'এতে কি Reading এবং Writing দুটি অংশই থাকবে?',
        answer: 'হ্যাঁ, Part A (Reading) ও Part B (Writing) সম্পূর্ণভাবে কভার করা হয়েছে।',
      },
    ],
    reviews: [
      {
        id: 'r1',
        studentName: 'নুসরাত জাহান (নমুনা রিভিউ)',
        batch: 'SSC 2027',
        rating: 5,
        comment: 'নমুনা রিভিউ: Graph আর Chart বর্ণনা লেখার ফরম্যাটগুলো খুব কাজে দিয়েছে।',
        date: 'নমুনা তথ্য',
      },
    ],
  },
  {
    id: 'course-bangla-2',
    slug: 'ssc-27-28-bangla-2nd-paper-full-suggestion',
    title: 'SSC 27/28 বাংলা ২য় পত্র — Full Suggestion',
    subtitle: 'ব্যাকরণ ও নির্মিতি অংশের পূর্ণাঙ্গ প্রস্তুতি',
    shortDescription:
      'SSC 2027 ও 2028 শিক্ষার্থীদের জন্য বাংলা ২য় পত্রের ব্যাকরণ MCQ এবং নির্মিতি অংশের সহজ সমাধান।',
    overview:
      'সম্পাদনাযোগ্য পরিচিতি: বাংলা ২য় পত্রের জটিল ব্যাকরণ অধ্যায়গুলো সহজ সূত্র ও উদাহরণের মাধ্যমে বুঝিয়ে দেওয়া হয়েছে যাতে শিক্ষার্থীরা মুখস্থ না করেই MCQ ও নির্মিতিতে ভালো করতে পারে।',
    thumbnail: '/assets/aistudio/Gemini_Generated_Image_50lo2850lo2850lo_97be2670.jpg',
    demoVideoUrl: '',
    category: 'Bangla',
    marketCategories: ['academic'],
    batchLabel: 'SSC 27/28',
    instructorSlug: 'sinha-kabir',
    instructorName: 'Sinha Mam',
    lessonsCount: 22,
    duration: '১৩ ঘণ্টা ১৫ মিনিট',
    enrolledCount: 310,
    originalPrice: 1600,
    discountedPrice: 1200,
    rating: 4.8,
    reviewsCount: 41,
    badge: 'জনপ্রিয়',
    featured: true,
    whatYouWillLearn: [
      'নতুন সিলেবাস অনুযায়ী বাংলা ব্যাকরণের সব অধ্যায়',
      'ব্যাকরণ MCQ নির্ভুলভাবে সমাধানের শর্টকাট কৌশল',
      'অনুচ্ছেদ, পত্র, ভাবসম্প্রসারণ ও প্রতিবেদন লেখার মানসম্মত নিয়ম',
      'বোর্ড পরীক্ষার জন্য চূড়ান্ত সাজেশন অনুশীলন',
    ],
    requirements: [
      'SSC বাংলা ২য় পত্র বোর্ড বই',
      'নিয়মিত অনুশীলনের আগ্রহ',
    ],
    whoShouldEnroll: [
      'SSC 2027 ও 2028 ব্যাচের সকল বিভাগের শিক্ষার্থী',
      'যারা বাংলা ব্যাকরণ MCQ নিয়ে চিন্তিত',
    ],
    benefits: [
      'সংক্ষিপ্ত ব্যাকরণ নোট ও শিট',
      'নির্মিতি অংশের আদর্শ কাঠামো',
      'অধ্যায়ভিত্তিক MCQ অনুশীলন',
    ],
    curriculum: [
      {
        id: 'm1',
        title: 'মডিউল ০১: ধ্বনিতত্ত্ব, শব্দ ও পদ প্রকরণ',
        duration: '৪ ঘণ্টা ৩০ মিনিট',
        lessons: [
          { id: 'l1', title: 'ধ্বনি ও বর্ণের উচ্চারণ ও শ্রেণিবিভাগ', duration: '৪৫ মিনিট', isPreview: true },
          { id: 'l2', title: 'সমাস, সন্ধি ও উপসর্গ সহজ কৌশল', duration: '৬০ মিনিট' },
        ],
      },
      {
        id: 'm2',
        title: 'মডিউল ০২: বাক্যতত্ত্ব ও বাগধারা',
        duration: '৪ ঘণ্টা ১৫ মিনিট',
        lessons: [
          { id: 'l3', title: 'বাক্যের গঠন ও রূপান্তর অনুশীলন', duration: '৫০ মিনিট' },
          { id: 'l4', title: 'গুরুত্বপূর্ণ বাগধারা ও সমার্থক শব্দ', duration: '৪২ মিনিট' },
        ],
      },
      {
        id: 'm3',
        title: 'মডিউল ০৩: নির্মিতি ও চূড়ান্ত সাজেশন',
        duration: '৪ ঘণ্টা ৩০ মিনিট',
        lessons: [
          { id: 'l5', title: 'প্রতিবেদন, আবেদনপত্র ও ভাবসম্প্রসারণ', duration: '৫৮ মিনিট' },
          { id: 'l6', title: 'পূর্ণাঙ্গ সাজেশন ও মডেল টেস্ট আলোচনা', duration: '৫৫ মিনিট' },
        ],
      },
    ],
    faqs: [
      {
        question: 'SSC 2027 এবং 2028 উভয় ব্যাচ কি এই কোর্স করতে পারবে?',
        answer: 'হ্যাঁ, সিলেবাস অনুযায়ী উভয় ব্যাচের শিক্ষার্থীরাই সহজে অনুসরণ করতে পারবে।',
      },
    ],
    reviews: [
      {
        id: 'r1',
        studentName: 'মেহেরুন নেসা (নমুনা রিভিউ)',
        batch: 'SSC 2027',
        rating: 5,
        comment: 'নমুনা রিভিউ: Sinha Mam-এর ক্লাসে ব্যাকরণের কঠিন অধ্যায়গুলো একদম পরিষ্কার হয়েছে।',
        date: 'নমুনা তথ্য',
      },
    ],
  },
  {
    id: 'course-biology-ch6',
    slug: 'ssc-27-28-biology-chapter-6-transport-in-organisms',
    title: 'SSC 2027/28 Biology — ৬ষ্ঠ অধ্যায়: জীবের পরিবহন',
    subtitle: 'এক ক্লাসেই পুরো অধ্যায় · Basic + MCQ + CQ + SQ',
    shortDescription:
      'Biology ৬ষ্ঠ অধ্যায় (জীবের পরিবহন) Basic ধারণা থেকে শুরু করে MCQ, CQ ও SQ বোর্ড প্রশ্ন সমাধান।',
    overview:
      'সম্পাদনাযোগ্য পরিচিতি: জীবের পরিবহন অধ্যায়টি SSC Biology-এর অন্যতম গুরুত্বপূর্ণ অধ্যায়। উদ্ভিদে পানি পরিবহন, রক্তের উপাদান ও হৃৎপিণ্ডের কাজ চিত্রসহ সহজভাবে শেখানো হয়েছে।',
    thumbnail: '/assets/aistudio/Gemini_Generated_Image_adr5btadr5btadr5_66a5ed51.jpg',
    demoVideoUrl: '',
    category: 'Biology',
    marketCategories: ['academic', 'science-physics'],
    batchLabel: 'SSC 2027/28',
    instructorSlug: 'sinha-kabir',
    instructorName: 'Sinha Kabir',
    lessonsCount: 16,
    duration: '৮ ঘণ্টা ৪৫ মিনিট',
    enrolledCount: 290,
    originalPrice: 1600,
    discountedPrice: 1150,
    rating: 4.9,
    reviewsCount: 47,
    badge: 'সেরা কোর্স',
    featured: true,
    whatYouWillLearn: [
      'ব্যাপন, অভিস্রবণ, প্রস্বেদন ও জাইলেম-ফ্লোয়েম পরিবহন',
      'রক্তের উপাদান, রক্তের গ্রুপ ও হৃৎপিণ্ডের রক্ত সঞ্চালন প্রক্রিয়া',
      'সৃজনশীল (CQ) প্রশ্নের জন্য নির্ভুল চিত্র অঙ্কন ও চিহ্নিতকরণ',
      'অধ্যায়ভিত্তিক গুরুত্বপূর্ণ MCQ ও SQ প্রশ্নব্যাংক সমাধান',
    ],
    requirements: [
      'SSC জীববিজ্ঞান পাঠ্যবই (৬ষ্ঠ অধ্যায়)',
      'চিত্র অঙ্কনের জন্য পেন্সিল ও খাতা',
    ],
    whoShouldEnroll: [
      'SSC 2027/28 বিজ্ঞান বিভাগের শিক্ষার্থী',
      'যারা হৃৎপিণ্ড ও রক্ত সঞ্চালন অধ্যায় সহজে বুঝতে চায়',
    ],
    benefits: [
      'চিহ্নিত চিত্রসহ কুইক রিভিশন নোট',
      'সৃজনশীল (CQ) ও সংক্ষিপ্ত (SQ) উত্তর লেখার গাইড',
      'অধ্যায়ভিত্তিক MCQ প্র্যাকটিস',
    ],
    curriculum: [
      {
        id: 'm1',
        title: 'মডিউল ০১: উদ্ভিদে পরিবহন ও প্রস্বেদন',
        duration: '২ ঘণ্টা ৫০ মিনিট',
        lessons: [
          { id: 'l1', title: 'ইমবাইবিশন, ব্যাপন ও অভিস্রবণ বেসিক', duration: '৪৫ মিনিট', isPreview: true },
          { id: 'l2', title: 'রস উত্তোলন ও প্রস্বেদনের কৌশল', duration: '৫০ মিনিট' },
        ],
      },
      {
        id: 'm2',
        title: 'মডিউল ০২: মানব রক্ত সঞ্চালন ও হৃৎপিণ্ড',
        duration: '৩ ঘণ্টা ২৫ মিনিট',
        lessons: [
          { id: 'l3', title: 'রক্তকণিকা, রক্তরস ও রক্তের গ্রুপ নির্ণয়', duration: '৫৫ মিনিট' },
          { id: 'l4', title: 'হৃৎপিণ্ডের গঠন ও রক্ত প্রবাহের ধাপ', duration: '৬৫ মিনিট' },
        ],
      },
      {
        id: 'm3',
        title: 'মডিউল ০৩: Basic + MCQ + CQ + SQ সমাধান',
        duration: '২ ঘণ্টা ৩০ মিনিট',
        lessons: [
          { id: 'l5', title: 'বোর্ড সৃজনশীল (CQ) ও SQ কর্মশালা', duration: '৫৫ মিনিট' },
          { id: 'l6', title: '৫০টি গুরুত্বপূর্ণ অধ্যায়ভিত্তিক MCQ', duration: '৪৫ মিনিট' },
        ],
      },
    ],
    faqs: [
      {
        question: 'সৃজনশীল প্রশ্নের চিত্র আঁকা কি দেখানো হয়েছে?',
        answer: 'হ্যাঁ, হৃৎপিণ্ড ও পরিবহন কলার চিত্র ধাপে ধাপে আঁকার কৌশল দেখানো হয়েছে।',
      },
    ],
    reviews: [
      {
        id: 'r1',
        studentName: 'সাদিয়া ইসলাম (নমুনা রিভিউ)',
        batch: 'SSC 2027',
        rating: 5,
        comment: 'নমুনা রিভিউ: হৃৎপিণ্ডের রক্ত সঞ্চালন আর CQ লেখার নিয়ম খুব সুন্দরভাবে বুঝেছি।',
        date: 'নমুনা তথ্য',
      },
    ],
  },
  {
    id: 'course-ict-ch1',
    slug: 'ssc-27-28-ict-chapter-1-full-chapter',
    title: 'SSC 2027/28 ICT — ১ম অধ্যায়: তথ্য ও যোগাযোগ প্রযুক্তি',
    subtitle: 'এক ক্লাসেই Full Chapter Complete · Basic + MCQ + CQ + SQ',
    shortDescription:
      'SSC 2027/28 ICT ১ম অধ্যায়ের প্রতিটি গুরুত্বপূর্ণ তথ্য, MCQ ট্র্যাপ ও সৃজনশীল প্রশ্ন সমাধান।',
    overview:
      'সম্পাদনাযোগ্য পরিচিতি: Rafsan Vaiya-এর তত্ত্বাবধানে ICT ১ম অধ্যায় (তথ্য ও যোগাযোগ প্রযুক্তি এবং আমাদের বাংলাদেশ) সহজ গল্প ও পয়েন্টের মাধ্যমে পূর্ণাঙ্গভাবে শেখানো হয়েছে।',
    thumbnail: '/assets/aistudio/Gemini_Generated_Image_dc3ucldc3ucldc3u_00449549.jpg',
    demoVideoUrl: '',
    category: 'ICT',
    marketCategories: ['academic', 'technology'],
    batchLabel: 'SSC 2027/28',
    instructorSlug: 'rafsan-vaiya',
    instructorName: 'Rafsan Vaiya',
    lessonsCount: 14,
    duration: '৭ ঘণ্টা ২০ মিনিট',
    enrolledCount: 265,
    originalPrice: 1500,
    discountedPrice: 1100,
    rating: 4.8,
    reviewsCount: 39,
    badge: 'নতুন',
    featured: true,
    whatYouWillLearn: [
      'তথ্য ও যোগাযোগ প্রযুক্তির বিকাশ ও প্রধান ব্যক্তিত্বদের অবদান',
      'ই-লার্নিং, ই-গভর্ন্যান্স, ই-কমার্স ও কর্মক্ষেত্রে ICT ব্যবহার',
      'পাঠ্যবইয়ের লাইন থেকে আসা ট্রিকি MCQ সমাধান',
      'সৃজনশীল (CQ) ও সংক্ষিপ্ত (SQ) প্রশ্ন লেখার নিয়ম',
    ],
    requirements: [
      'SSC ICT বোর্ড পাঠ্যবই',
      'পূর্বের কোনো টেকনিক্যাল অভিজ্ঞতার প্রয়োজন নেই',
    ],
    whoShouldEnroll: [
      'বিজ্ঞান, ব্যবসায় শিক্ষা ও মানবিক বিভাগের SSC 2027/28 শিক্ষার্থী',
      'যারা ICT-তে পূর্ণ নম্বর পেতে চায়',
    ],
    benefits: [
      'লাইন-বাই-লাইন MCQ রিভিশন নোট',
      'SQ ও CQ মডেল উত্তরপত্র',
      'অধ্যায় শেষে কুইক চেকপয়েন্ট',
    ],
    curriculum: [
      {
        id: 'm1',
        title: 'মডিউল ০১: ICT ভিত্তি ও ডিজিটাল বাংলাদেশ',
        duration: '২ ঘণ্টা ৪০ মিনিট',
        lessons: [
          { id: 'l1', title: 'একুশ শতকের দক্ষতা ও কম্পিউটিংয়ের পথিকৃৎ', duration: '৪৫ মিনিট', isPreview: true },
          { id: 'l2', title: 'ই-গভর্ন্যান্স, ই-সার্ভিস ও ই-কমার্স', duration: '৫০ মিনিট' },
        ],
      },
      {
        id: 'm2',
        title: 'মডিউল ০২: Basic + MCQ + CQ + SQ পরীক্ষা প্রস্তুতি',
        duration: '৪ ঘণ্টা ৪০ মিনিট',
        lessons: [
          { id: 'l3', title: 'পাঠ্যবইয়ের গুরুত্বপূর্ণ সাল ও তথ্য MCQ ড্রিল', duration: '৫৫ মিনিট' },
          { id: 'l4', title: 'বোর্ড CQ ও SQ লেখার কৌশল', duration: '৪৮ মিনিট' },
        ],
      },
    ],
    faqs: [
      {
        question: 'এতে কি MCQ এবং CQ উভয়েরই প্রস্তুতি রয়েছে?',
        answer: 'হ্যাঁ, Basic ধারণার পাশাপাশি MCQ, CQ ও SQ সবই অন্তর্ভুক্ত।',
      },
    ],
    reviews: [
      {
        id: 'r1',
        studentName: 'মাহমুদুল হাসান (নমুনা রিভিউ)',
        batch: 'SSC 2028',
        rating: 5,
        comment: 'নমুনা রিভিউ: সব সাল আর ই-সার্ভিসের পার্থক্যগুলো খুব পরিষ্কারভাবে বুঝেছি।',
        date: 'নমুনা তথ্য',
      },
    ],
  },
  {
    id: 'course-physics-sound',
    slug: 'ssc-2027-physics-sound-and-waves',
    title: 'SSC 2027 Physics — শব্দ ও তরঙ্গ (One Shot)',
    subtitle: 'Basic · CQ · MCQ · SQ পূর্ণাঙ্গ মাস্টারক্লাস',
    shortDescription:
      'Physics-এর তরঙ্গ সমীকরণ, প্রতিধ্বনি (Echo) অঙ্ক এবং Basic + CQ + MCQ + SQ সম্পূর্ণ সমাধান।',
    overview:
      'সম্পাদনাযোগ্য পরিচিতি: Rupam Khan-এর এই Physics ক্লাসে শব্দ ও তরঙ্গ অধ্যায়ের তরঙ্গবেগ, কম্পাঙ্ক, তরঙ্গদৈর্ঘ্য এবং প্রতিধ্বনি সংক্রান্ত সব সৃজনশীল গাণিতিক সমস্যা সহজভাবে শেখানো হয়েছে।',
    thumbnail: '/assets/aistudio/Gemini_Generated_Image_zbsryfzbsryfzbsr_66d84645.jpg',
    demoVideoUrl: '',
    category: 'Physics',
    marketCategories: ['academic', 'science-physics'],
    batchLabel: 'SSC 2027',
    instructorSlug: 'rupam-khan',
    instructorName: 'Rupam Khan',
    lessonsCount: 18,
    duration: '৯ ঘণ্টা ৪০ মিনিট',
    enrolledCount: 340,
    originalPrice: 1800,
    discountedPrice: 1290,
    rating: 4.9,
    reviewsCount: 52,
    badge: 'জনপ্রিয়',
    featured: true,
    whatYouWillLearn: [
      'তরঙ্গের বৈশিষ্ট্য, অনুপ্রস্থ ও অনুদৈর্ঘ্য তরঙ্গের পার্থক্য',
      'v = fλ এবং তাপমাত্রার সাথে শব্দের বেগের গাণিতিক সমস্যা',
      'প্রতিধ্বনি (Echo) শোনার ন্যূনতম দূরত্ব ও কূপ/পাহাড় সংক্রান্ত অঙ্ক',
      'সম্পূর্ণ Basic, CQ, MCQ ও SQ বোর্ড প্রশ্ন অনুশীলন',
    ],
    requirements: [
      'সায়েন্টিফিক ক্যালকুলেটর ও SSC পদার্থবিজ্ঞান বই',
      'সাধারণ বীজগণিতের ধারণা',
    ],
    whoShouldEnroll: [
      'SSC 2027 বিজ্ঞান বিভাগের পরীক্ষার্থী',
      'যাদের প্রতিধ্বনি ও তরঙ্গের অঙ্কে সমস্যা হয়',
    ],
    benefits: [
      'সূত্র ও একক রূপান্তর চার্ট',
      'ধাপে ধাপে CQ গাণিতিক সমাধান',
      'ওয়ান-শট রিভিশন গাইড',
    ],
    curriculum: [
      {
        id: 'm1',
        title: 'মডিউল ০১: তরঙ্গ ও শব্দ সঞ্চালন',
        duration: '৩ ঘণ্টা ১৫ মিনিট',
        lessons: [
          { id: 'l1', title: 'বিস্তার, তরঙ্গদৈর্ঘ্য, কম্পাঙ্ক ও পর্যায়কাল', duration: '৫০ মিনিট', isPreview: true },
          { id: 'l2', title: 'শব্দের বেগ ও তাপমাত্রার প্রভাব', duration: '৫৫ মিনিট' },
        ],
      },
      {
        id: 'm2',
        title: 'মডিউল ০২: প্রতিধ্বনি ও গাণিতিক সমস্যা',
        duration: '৩ ঘণ্টা ২৫ মিনিট',
        lessons: [
          { id: 'l3', title: 'প্রতিধ্বনি শোনার শর্ত ও কূপ সংক্রান্ত অঙ্ক', duration: '৬০ মিনিট' },
          { id: 'l4', title: 'তীক্ষ্ণতা, তীব্রতা ও শব্দোত্তর তরঙ্গ', duration: '৪৫ মিনিট' },
        ],
      },
      {
        id: 'm3',
        title: 'মডিউল ০৩: CQ + MCQ + SQ ওয়ান-শট প্র্যাকটিস',
        duration: '৩ ঘণ্টা',
        lessons: [
          { id: 'l5', title: 'বোর্ড সৃজনশীল (CQ) অঙ্ক সমাধান', duration: '৬৫ মিনিট' },
          { id: 'l6', title: 'দ্রুত MCQ ও SQ ধারণা যাচাই', duration: '৪৫ মিনিট' },
        ],
      },
    ],
    faqs: [
      {
        question: 'প্রতিধ্বনি ও তাপমাত্রা সম্পর্কিত কঠিন অঙ্কগুলো কি করানো হয়েছে?',
        answer: 'হ্যাঁ, বোর্ড পরীক্ষায় আসা বিভিন্ন ধরনের প্রতিধ্বনি ও শব্দের বেগের অঙ্ক ধাপে ধাপে করানো হয়েছে।',
      },
    ],
    reviews: [
      {
        id: 'r1',
        studentName: 'ফারহান সাদিক (নমুনা রিভিউ)',
        batch: 'SSC 2027',
        rating: 5,
        comment: 'নমুনা রিভিউ: প্রতিধ্বনির অঙ্কগুলো আগে কঠিন লাগত, এখন খুব সহজেই সমাধান করতে পারি।',
        date: 'নমুনা তথ্য',
      },
    ],
  },
];

export const COUPONS: Coupon[] = [
  {
    code: 'SHOPON20',
    discountType: 'percentage',
    discountValue: 20,
    description: '২০% ডেমো একাডেমিক ছাড়',
    active: true,
  },
  {
    code: 'RAJSHAHI15',
    discountType: 'percentage',
    discountValue: 15,
    description: '১৫% কমিউনিটি ওয়েলকাম ছাড়',
    active: true,
  },
  {
    code: 'SSC2027',
    discountType: 'fixed',
    discountValue: 200,
    description: '৳২০০ ফ্ল্যাট ব্যাচ ছাড়',
    active: true,
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'w1',
    iconKey: 'layers' as const,
    title: 'বেসিক থেকে অ্যাডভান্সড',
    description: 'প্রতিটি অধ্যায় একদম মূল ধারণা থেকে শুরু করে CQ ও MCQ দক্ষতা পর্যন্ত শেখানো হয়।',
  },
  {
    id: 'w2',
    iconKey: 'target' as const,
    title: 'বোর্ড-কেন্দ্রিক সাজেশন',
    description: 'Pre-Test এবং Test পরীক্ষার উপযোগী কমন ও গুরুত্বপূর্ণ প্রশ্ন বিশ্লেষণ।',
  },
  {
    id: 'w3',
    iconKey: 'users' as const,
    title: 'অভিজ্ঞ মেন্টর গাইডলাইন',
    description: 'রাজশাহীর অভিজ্ঞ বিষয়ভিত্তিক শিক্ষকদের সরাসরি ও সহজবোধ্য পাঠদান।',
  },
  {
    id: 'w4',
    iconKey: 'sparkles' as const,
    title: 'গোছানো Online Class',
    description: 'মোবাইল ও কম্পিউটার যেকোনো ডিভাইস থেকে সহজেই অধ্যায়ভিত্তিক রিভিশনের সুবিধা।',
  },
];

// প্রদর্শনী (Demo Placeholder) রিভিউ — বাংলা, English ও Banglish মিশ্রণে
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    studentName: 'আরিফুল ইসলাম (নমুনা)',
    initials: 'আ',
    courseName: 'SSC 2027 English 2nd Paper',
    review: 'নমুনা মতামত: গ্রামার আর ১০০ নাম্বারের Pre-Test সাজেশনগুলো এত গোছানো যে পরীক্ষার ভয় একদম কেটে গেছে।',
    rating: 5,
    batch: 'SSC 2027 · রাজশাহী',
  },
  {
    id: 't2',
    studentName: 'Tasnim Tabassum (Demo)',
    initials: 'T',
    courseName: 'SSC Biology — Chapter 6',
    review: 'Demo Review: Having Basic, MCQ, CQ, and SQ clearly structured in one chapter made Biology revision effortless.',
    rating: 5,
    batch: 'SSC 2027/28 · Science',
  },
  {
    id: 't3',
    studentName: 'রাফিউল করিম (নমুনা)',
    initials: 'রা',
    courseName: 'SSC 2027 Physics — শব্দ ও তরঙ্গ',
    review: 'নমুনা মতামত: Vaiya-er one-shot class-e echo math gulo khub easily bujhte perechi. Physics ekhon onek mojar lage!',
    rating: 5,
    batch: 'SSC 2027 · Science',
  },
  {
    id: 't4',
    studentName: 'মেহজাবিন আক্তার (নমুনা)',
    initials: 'মে',
    courseName: 'SSC 27/28 বাংলা ২য় পত্র',
    review: 'নমুনা মতামত: বাংলা ব্যাকরণের সমাস আর সন্ধির নিয়মগুলো মুখস্থ না করেই বুঝে সমাধান করতে পারছি।',
    rating: 5,
    batch: 'SSC 2027/28',
  },
  {
    id: 't5',
    studentName: 'Samin Yeasar (Demo)',
    initials: 'S',
    courseName: 'SSC 2027/28 ICT Chapter 1',
    review: 'Demo Review: ICT Chapter 1-er protita important date ar MCQ trap khub sundor kore note kora chilo.',
    rating: 5,
    batch: 'SSC 2028 · Academic',
  },
  {
    id: 't6',
    studentName: 'সাব্বির হোসেন (নমুনা)',
    initials: 'সা',
    courseName: 'SSC 2027 English 1st Paper',
    review: 'নমুনা মতামত: Unseen passage আর Graph-Chart লেখার কৌশলগুলো শিখে নিজের ওপর আত্মবিশ্বাস বেড়েছে।',
    rating: 5,
    batch: 'SSC 2027 · রাজশাহী',
  },
];

export const EXAMS: ExamItem[] = [
  {
    id: 'exam-eng-2-demo',
    title: 'SSC 2027 English 2nd Paper — Grammar Practice',
    category: 'SSC English',
    status: 'available',
    durationMinutes: 10,
    totalQuestions: 5,
    totalMarks: 25,
    instructions: [
      'এটি একটি প্রদর্শনী (Demo) পরীক্ষা — নমুনা SSC গ্রামার প্রশ্ন নিয়ে তৈরি।',
      'প্রতিটি প্রশ্নের মান ৫ নম্বর। সঠিক অপশনটি নির্বাচন করে পরবর্তী প্রশ্নে যান।',
      'Submit Exam বাটনে ক্লিক করে তাৎক্ষণিক ডেমো ফলাফল ও ব্যাখ্যা দেখতে পারবেন।',
    ],
    questions: [
      {
        id: 'q1',
        question: 'Neither the teacher nor the students ____ present in the laboratory yesterday.',
        options: ['was', 'were', 'has been', 'is'],
        correctIndex: 1,
        explanation: '"Neither...nor" থাকলে নিকটবর্তী plural subject ("students") অনুযায়ী "were" বসে।',
      },
      {
        id: 'q2',
        question: 'Choose the correct complex transformation of: "Work hard to succeed in life."',
        options: [
          'If you work hard, you will succeed in life.',
          'Work hard and you succeed in life.',
          'Working hard brings success in life.',
          'You work hard for succeeding in life.',
        ],
        correctIndex: 0,
        explanation: 'শর্তমূলক subordinate clause "If you work hard" ব্যবহার করলে এটি সঠিক complex sentence হয়।',
      },
      {
        id: 'q3',
        question: 'Identify the right tag question: "Let us revise the English suggestion, ____?"',
        options: ['will we', 'shall we', 'don’t we', 'aren’t we'],
        correctIndex: 1,
        explanation: '"Let us / Let’s" দিয়ে শুরু হওয়া প্রস্তাবমূলক বাক্যে tag question হিসেবে "shall we?" বসে।',
      },
      {
        id: 'q4',
        question: 'He spoke so softly ____ nobody could hear the answer.',
        options: ['that', 'lest', 'unless', 'as if'],
        correctIndex: 0,
        explanation: 'ইংরেজিতে "so ... that" একটি নির্ধারিত correlative pair।',
      },
      {
        id: 'q5',
        question: 'Select the correct preposition: "The new batch is committed ____ academic excellence."',
        options: ['with', 'for', 'to', 'upon'],
        correctIndex: 2,
        explanation: '"Committed to" হলো সঠিক prepositional collocation।',
      },
    ],
  },
  {
    id: 'exam-physics-waves-demo',
    title: 'SSC Physics — শব্দ ও তরঙ্গ Practice Assessment',
    category: 'SSC Science',
    status: 'practice',
    durationMinutes: 8,
    totalQuestions: 4,
    totalMarks: 20,
    instructions: [
      'শব্দ ও তরঙ্গ অধ্যায়ের মৌলিক ধারণা যাচাইয়ের ডেমো কুইজ।',
      'সাবমিট করার পর প্রতিটি প্রশ্নের সঠিক ব্যাখ্যা দেখতে পারবেন।',
    ],
    questions: [
      {
        id: 'pq1',
        question: 'মানুষের কানে প্রতিধ্বনি শোনার ন্যূনতম সময় ব্যবধান কত?',
        options: ['০.০১ সেকেন্ড', '০.১ সেকেন্ড', '১.০ সেকেন্ড', '০.৫ সেকেন্ড'],
        correctIndex: 1,
        explanation: 'মানুষের শ্রবণানুভূতির স্থায়িত্বকাল প্রায় ০.১ সেকেন্ড।',
      },
      {
        id: 'pq2',
        question: 'তরঙ্গবেগ (v), কম্পাঙ্ক (f) এবং তরঙ্গদৈর্ঘ্য (λ)-এর সঠিক সম্পর্ক কোনটি?',
        options: ['v = f / λ', 'v = f × λ', 'v = λ / f', 'v = f² × λ'],
        correctIndex: 1,
        explanation: 'তরঙ্গবেগ = কম্পাঙ্ক × তরঙ্গদৈর্ঘ্য (v = fλ)।',
      },
      {
        id: 'pq3',
        question: 'বায়ু মাধ্যমে শব্দ তরঙ্গ কোন ধরনের তরঙ্গ?',
        options: ['অনুপ্রস্থ তরঙ্গ', 'তড়িৎচুম্বকীয় তরঙ্গ', 'অনুদৈর্ঘ্য তরঙ্গ', 'স্থির আলোক তরঙ্গ'],
        correctIndex: 2,
        explanation: 'বায়ুতে শব্দ সংকোচন ও প্রসারণের মাধ্যমে অগ্রসর হয় বলে এটি অনুদৈর্ঘ্য তরঙ্গ।',
      },
      {
        id: 'pq4',
        question: 'একটি শব্দ তরঙ্গের কম্পাঙ্ক 500 Hz এবং তরঙ্গদৈর্ঘ্য 0.68 m হলে শব্দের বেগ কত?',
        options: ['340 m/s', '330 m/s', '350 m/s', '272 m/s'],
        correctIndex: 0,
        explanation: 'v = fλ = 500 × 0.68 = 340 m/s।',
      },
    ],
  },
  {
    id: 'exam-ict-ch1-demo',
    title: 'SSC ICT Chapter 1 — Weekly Practice Test',
    category: 'SSC ICT',
    status: 'practice',
    durationMinutes: 8,
    totalQuestions: 4,
    totalMarks: 20,
    instructions: [
      'ICT ১ম অধ্যায়ের ওপর প্রদর্শনী প্র্যাকটিস টেস্ট।',
      'প্রতিটি প্রশ্নের একটি সঠিক উত্তর নির্বাচন করুন।',
    ],
    questions: [
      {
        id: 'iq1',
        question: 'চার্লস ব্যাবেজের অ্যানালিটিক্যাল ইঞ্জিনের জন্য প্রথম অ্যালগরিদম রচনা করেন কে?',
        options: ['চার্লস ব্যাবেজ', 'অ্যাডা লাভলেস', 'টিম বার্নার্স-লি', 'জগদীশ চন্দ্র বসু'],
        correctIndex: 1,
        explanation: 'অ্যাডা লাভলেস বিশ্বের প্রথম কম্পিউটার প্রোগ্রামিং অ্যালগরিদম রচনা করেন।',
      },
      {
        id: 'iq2',
        question: 'নাগরিক সেবা ও সরকারি কার্যক্রম অনলাইনে পাওয়াকে কী বলে?',
        options: ['ই-গভর্ন্যান্স', 'ই-টিকেটিং', 'টেলিমেডিসিন', 'ই-পাবলিশিং'],
        correctIndex: 0,
        explanation: 'ই-গভর্ন্যান্সের মাধ্যমে নাগরিক সেবা দ্রুত ও স্বচ্ছভাবে পৌঁছে দেওয়া হয়।',
      },
      {
        id: 'iq3',
        question: 'HTTP এবং HTML প্রোটোকল উদ্ভাবন করেন কে?',
        options: ['মার্ক জাকারবার্গ', 'রে টমলিনসন', 'টিম বার্নার্স-লি', 'স্টিভ জবস'],
        correctIndex: 2,
        explanation: 'টিম বার্নার্স-লি ওয়ার্ল্ড ওয়াইড ওয়েবের জনক।',
      },
      {
        id: 'iq4',
        question: 'বাংলাদেশে ICT ব্যবহার করে দূরবর্তী চিকিৎসা সেবা প্রদানকে কী বলে?',
        options: ['ই-এমটি', 'টেলিমেডিসিন', 'ই-পুর্জি', 'ই-লার্নিং'],
        correctIndex: 1,
        explanation: 'টেলিমেডিসিনের মাধ্যমে ঘরে বসে বিশেষজ্ঞ চিকিৎসকের পরামর্শ নেওয়া যায়।',
      },
    ],
  },
  {
    id: 'exam-bangla-upcoming',
    title: 'SSC 27/28 বাংলা ২য় পত্র — Model Test 01',
    category: 'SSC Bangla',
    status: 'upcoming',
    durationMinutes: 45,
    totalQuestions: 30,
    totalMarks: 30,
    scheduledDate: 'শীঘ্রই শুরু হবে',
    instructions: ['ব্যাচ ঘোষণার পর লাইভ পরীক্ষার সময়সূচি যুক্ত করা হবে।'],
    questions: [],
  },
];

export const RESULTS_PORTALS: ResultPortalLink[] = [
  {
    id: 'eboard',
    title: 'E-Board Results',
    description: 'বাংলাদেশের শিক্ষা বোর্ডের ফলাফল দেখুন।',
    url: 'https://eboardresults.com/v2/home',
  },
  {
    id: 'educationboard',
    title: 'Education Board Portal',
    description: 'অফিসিয়াল শিক্ষা বোর্ডের ফলাফল দেখুন।',
    url: 'https://educationboardresults.gov.bd/v2/home',
  },
];
