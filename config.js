/**
 * ============================================================================
 * BANGLADESH GOVT-COMPLIANT SCHOOL / MADRASA PORTAL CONFIGURATION
 * ============================================================================
 * Edit ONLY this file to customize the website for a client.
 * Set enableDemoSwitcher: false before final client deployment.
 * ============================================================================
 */
window.SCHOOL_CONFIG = {
  defaultLang: "bn",
  institutionType: "madrasa",
  enableDemoSwitcher: true,

  theme: {
    primary: "#005B41",
    primaryDark: "#003D2B",
    accent: "#DC2626",
    gold: "#C8922A"
  },

  heroPhoto: "assets/images/campus-hero.jpg",

  // Live Sales Demo Presets (High School / Madrasa / School & College)
  presets: {
    madrasa: {
      badge: { bn: "এমপিওভুক্ত আলিম মাদরাসা", en: "MPO Listed Alim Madrasa" },
      name: { bn: "দারুল উলুম ইসলামিয়া আলিম মাদরাসা", en: "Darul Ulum Islamia Alim Madrasa" },
      address: { bn: "উপজেলা: সদর, জেলা: কুমিল্লা", en: "Upazila: Sadar, District: Cumilla" },
      board: { bn: "বাংলাদেশ মাদরাসা শিক্ষা বোর্ড, ঢাকা", en: "Bangladesh Madrasah Education Board, Dhaka" },
      eiin: "105891",
      institutionCode: "18204",
      mpoCode: "1904112203",
      established: "1975",
      students: [
        { cls: { bn: "ইবতেদায়ী ১ম-৫ম", en: "Ebtedayi (1-5)" }, shift: "Morning (A)", boys: 145, girls: 138 },
        { cls: { bn: "দাখিল ৬ষ্ঠ", en: "Dakhil 6" }, shift: "Day (A, B)", boys: 68, girls: 74 },
        { cls: { bn: "দাখিল ৭ম", en: "Dakhil 7" }, shift: "Day (A, B)", boys: 64, girls: 66 },
        { cls: { bn: "দাখিল ৮ম", en: "Dakhil 8" }, shift: "Day (A, B)", boys: 61, girls: 65 },
        { cls: { bn: "দাখিল ৯ম-১০ম", en: "Dakhil 9-10" }, shift: "Day (Gen & Sci)", boys: 98, girls: 104 },
        { cls: { bn: "আলিম ১ম-২য় বর্ষ", en: "Alim (1st & 2nd)" }, shift: "Day", boys: 76, girls: 68 }
      ],
      boardResults: [
        { year: "2025", exam: "Dakhil & Alim", appeared: 164, passed: 161, gpa5: 39 },
        { year: "2024", exam: "Dakhil & Alim", appeared: 152, passed: 148, gpa5: 32 },
        { year: "2023", exam: "Dakhil & Alim", appeared: 144, passed: 139, gpa5: 27 }
      ],
      routineSubjects: ["Al-Quran & Tajwid", "Al-Hadith", "Arabic", "Bangla", "English", "Mathematics / ICT"]
    },
    school: {
      badge: { bn: "সরকারি ও এমপিওভুক্ত উচ্চ বিদ্যালয়", en: "MPO Secondary High School" },
      name: { bn: "আদর্শ মডেল উচ্চ বিদ্যালয়", en: "Adarsha Model High School" },
      address: { bn: "সাভার, জেলা: ঢাকা", en: "Savar, District: Dhaka" },
      board: { bn: "মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, ঢাকা", en: "Dhaka Education Board" },
      eiin: "108452",
      institutionCode: "1425",
      mpoCode: "2608041301",
      established: "1968",
      students: [
        { cls: { bn: "৬ষ্ঠ শ্রেণি", en: "Class 6" }, shift: "Morning/Day", boys: 128, girls: 134 },
        { cls: { bn: "৭ম শ্রেণি", en: "Class 7" }, shift: "Morning/Day", boys: 120, girls: 126 },
        { cls: { bn: "৮ম শ্রেণি", en: "Class 8" }, shift: "Day (A, B)", boys: 115, girls: 122 },
        { cls: { bn: "৯ম শ্রেণি", en: "Class 9" }, shift: "Day (A, B, C)", boys: 112, girls: 118 },
        { cls: { bn: "১০ম (এসএসসি)", en: "Class 10 (SSC)" }, shift: "Day (A, B, C)", boys: 105, girls: 110 }
      ],
      boardResults: [
        { year: "2025", exam: "SSC", appeared: 208, passed: 204, gpa5: 48 },
        { year: "2024", exam: "SSC", appeared: 196, passed: 190, gpa5: 41 },
        { year: "2023", exam: "SSC", appeared: 185, passed: 178, gpa5: 35 }
      ],
      routineSubjects: ["Bangla", "English", "Mathematics", "General Science", "ICT", "BGS"]
    },
    college: {
      badge: { bn: "মডেল স্কুল এন্ড কলেজ", en: "Model School & College" },
      name: { bn: "শহীদ স্মৃতি পাবলিক স্কুল এন্ড কলেজ", en: "Shaheed Smriti Public School & College" },
      address: { bn: "মিরপুর, ঢাকা-১২১৬", en: "Mirpur, Dhaka-1216" },
      board: { bn: "ঢাকা শিক্ষা বোর্ড (স্কুল ও কলেজ)", en: "Dhaka Education Board (SSC & HSC)" },
      eiin: "108219",
      institutionCode: "1092",
      mpoCode: "2604091108",
      established: "1984",
      students: [
        { cls: { bn: "৬ষ্ঠ-৮ম", en: "Class 6-8" }, shift: "Morning & Day", boys: 260, girls: 275 },
        { cls: { bn: "৯ম-১০ম", en: "Class 9-10" }, shift: "Day (Sci/Com/Hum)", boys: 210, girls: 224 },
        { cls: { bn: "একাদশ (HSC)", en: "Class 11 (HSC)" }, shift: "Day", boys: 185, girls: 192 },
        { cls: { bn: "দ্বাদশ (HSC)", en: "Class 12 (HSC)" }, shift: "Day", boys: 178, girls: 188 }
      ],
      boardResults: [
        { year: "2025", exam: "SSC & HSC", appeared: 410, passed: 405, gpa5: 132 },
        { year: "2024", exam: "SSC & HSC", appeared: 392, passed: 386, gpa5: 118 },
        { year: "2023", exam: "SSC & HSC", appeared: 375, passed: 367, gpa5: 104 }
      ],
      routineSubjects: ["Physics / Economics", "Chemistry / Accounting", "Higher Math", "English", "Bangla", "ICT"]
    }
  },

  identity: {
    eiin: "105891",
    institutionCode: "18204",
    mpoCode: "1904112203",
    established: "1975",
    badge: { bn: "এমপিওভুক্ত আলিম মাদরাসা", en: "MPO Listed Alim Madrasa" },
    name: { bn: "দারুল উলুম ইসলামিয়া আলিম মাদরাসা", en: "Darul Ulum Islamia Alim Madrasa" },
    address: { bn: "উপজেলা: সদর, জেলা: কুমিল্লা", en: "Upazila: Sadar, District: Cumilla" },
    board: { bn: "বাংলাদেশ মাদরাসা শিক্ষা বোর্ড, ঢাকা", en: "Bangladesh Madrasah Education Board, Dhaka" },
    email: "info@institution.edu.bd",
    phone: "+880 1711-000101",
    website: "www.institution.edu.bd",
    shifts: { bn: "প্রভাতী ও দিবা", en: "Morning & Day" }
  },

  profile: {
    history: {
      bn: "১৯৭৫ সালে প্রতিষ্ঠিত এই প্রতিষ্ঠানটি নৈতিক মূল্যবোধের পাশাপাশি আধুনিক বিজ্ঞান, ইংরেজি ও তথ্যপ্রযুক্তি শিক্ষায় অঞ্চলের অন্যতম শ্রেষ্ঠ বিদ্যাপীঠ। মাউশি ও শিক্ষা বোর্ডের সকল বিধিবিধান অনুসরণ করে পূর্ণাঙ্গ ডিজিটাল ব্যবস্থাপনায় পরিচালিত হচ্ছে।",
      en: "Established in 1975, this institution combines strong moral values with modern science, English, and ICT. All operations strictly comply with DSHE, Ministry of Education, and Board directives."
    },
    vision: {
      bn: "নৈতিক মূল্যবোধ, বিজ্ঞানমনস্কতা ও প্রযুক্তিনির্ভর দক্ষতায় সমৃদ্ধ আদর্শ নাগরিক গড়ে তোলা।",
      en: "To develop ethical, scientifically minded, and technology-skilled citizens."
    },
    mission: {
      bn: "স্বচ্ছ একাডেমিক পরিচালনা, শতভাগ উপস্থিতি নিশ্চিতকরণ এবং ডিজিটাল সেবা প্রদান।",
      en: "Ensure transparent academic governance, 100% digital notices, and inclusive learning."
    }
  },

  leadership: {
    head: {
      title: { bn: "অধ্যক্ষ (প্রতিষ্ঠান প্রধান)", en: "Principal (Head of Institution)" },
      name: { bn: "মাওলানা মোঃ হাবিবুর রহমান (কামিল, এম.এ)", en: "Mawlana Md. Habibur Rahman (Kamil, M.A)" },
      photo: "assets/images/principal.jpg",
      message: {
        bn: "শিক্ষার্থীদের মেধা ও চরিত্র গঠনে অভিভাবক, শিক্ষক ও গভর্নিং বডির সমন্বিত প্রয়াস অব্যাহত রয়েছে। সরকারি নির্দেশনা অনুযায়ী প্রতিষ্ঠানের সকল তথ্য সবার জন্য উন্মুক্ত করা হয়েছে।",
        en: "Through the joint effort of teachers, guardians, and the governing body, we ensure quality education and complete public transparency as mandated by government circulars."
      }
    },
    chair: {
      title: { bn: "সভাপতি, গভর্নিং বডি / ম্যানেজিং কমিটি", en: "Chairman, Governing Body" },
      name: { bn: "অ্যাডভোকেট মোঃ নুরুল আমিন", en: "Advocate Md. Nurul Amin" },
      photo: "assets/images/chairman.jpg",
      message: {
        bn: "নিরাপদ ক্যাম্পাস, উপবৃত্তি স্বচ্ছতা ও আধুনিক বিজ্ঞানাগার উন্নয়নে পরিচালনা পর্ষদ সর্বদা সচেষ্ট।",
        en: "The Governing Body remains committed to safe campus facilities, transparent stipend delivery, and academic excellence."
      }
    }
  },

  notices: [
    {
      id: 1,
      category: "admission",
      date: "2026-12-01",
      memo: "Memo: 2026/ADM/14",
      title: { bn: "২০২৭ শিক্ষাবর্ষে ডিজিটাল লটারি ও ভর্তি বিজ্ঞপ্তি", en: "2027 Academic Session Digital Lottery & Admission Circular" },
      body: { bn: "আগামী ১০ ডিসেম্বর থেকে অনলাইন ও অফলাইন ভর্তি ফরম বিতরণ শুরু হবে। ১৭ ডিজিটের জন্ম নিবন্ধন সনদ ও ২ কপি পাসপোর্ট সাইজ ছবি আবশ্যক।", en: "Admission forms will be available from 10 December. A 17-digit Birth Registration Certificate and 2 passport photos are mandatory." }
    },
    {
      id: 2,
      category: "exam",
      date: "2026-11-28",
      memo: "Memo: 2026/EXM/42",
      title: { bn: "বার্ষিক পরীক্ষার ফলাফল ও মেধাতালিকা প্রকাশ সংক্রান্ত বিজ্ঞপ্তি", en: "Annual Examination Result & Merit List Publication" },
      body: { bn: "সকল শ্রেণির বার্ষিক পরীক্ষার ফলাফল আগামী ১৫ ডিসেম্বর সকাল ১০টায় প্রতিষ্ঠানের ওয়েবসাইট ও নোটিশ বোর্ডে প্রকাশিত হবে।", en: "Annual exam results will be published at 10:00 AM on 15 December on the official notice board and Result Lookup." }
    },
    {
      id: 3,
      category: "stipend",
      date: "2026-11-22",
      memo: "Memo: 2026/STP/09",
      title: { bn: "সমন্বিত উপবৃত্তি কর্মসূচি (HSP) তথ্য ও মোবাইল ব্যাংকিং হালনাগাদ", en: "Harmonized Stipend Program (HSP) Beneficiary Data Update" },
      body: { bn: "উপবৃত্তিপ্রাপ্ত সকল শিক্ষার্থীর অভিভাবকের জাতীয় পরিচয়পত্র (NID) ও সচল বিকাশ/নগদ নম্বর আগামী ৫ দিনের মধ্যে অফিসে জমা দেওয়ার নির্দেশ দেওয়া হলো।", en: "Students receiving stipends must verify guardian NID and active MFS numbers at the EMIS office within 5 working days." }
    },
    {
      id: 4,
      category: "general",
      date: "2026-11-16",
      memo: "Memo: 2026/GEN/88",
      title: { bn: "মহান বিজয় দিবস উদযাপন ও সরকারি ছুটির নোটিশ", en: "Victory Day Observance & Holiday Notice" },
      body: { bn: "১৬ ডিসেম্বর সকাল ৮টায় জাতীয় পতাকা উত্তোলন, দোয়া মাহফিল ও আলোচনা সভায় সকল শিক্ষক-শিক্ষার্থীর উপস্থিতি বাধ্যতামূলক।", en: "All teachers and students are requested to attend the flag hoisting and discussion program at 8:00 AM on 16 December." }
    }
  ],

  approvals: [
    { doc: "First Establishment & Academic Approval", memo: "BMEB/EST/1975/214", issue: "10 Jan 1975", valid: "Permanent", status: "Active" },
    { doc: "Board Recognition Renewal (Latest)", memo: "BMEB/REC/2024/6120", issue: "01 Jul 2024", valid: "30 Jun 2029", status: "Approved" },
    { doc: "MPO Inclusion & Govt. Pay Order", memo: "MoE/MPO/1904112203", issue: "15 Mar 1994", valid: "Active Monthly", status: "MPO Listed" },
    { doc: "Digital Computer Lab Registration", memo: "DoICT/SRL/2023/084", issue: "12 Feb 2023", valid: "Verified", status: "Operational" }
  ],

  committeeTenure: { bn: "মেয়াদকাল: ০১ জানুয়ারি ২০২৫ — ৩১ ডিসেম্বর ২০২৬", en: "Tenure: 01 Jan 2025 — 31 Dec 2026" },
  committee: [
    { name: "Advocate Md. Nurul Amin", photo: "assets/images/chairman.jpg", role: { bn: "সভাপতি", en: "Chairman / President" }, category: { bn: "বোর্ড মনোনীত", en: "Board Nominated" }, phone: "01819-000201" },
    { name: "Mawlana Md. Habibur Rahman", photo: "assets/images/principal.jpg", role: { bn: "সদস্য সচিব", en: "Member Secretary" }, category: { bn: "পদাধিকারবলে", en: "Ex-Officio" }, phone: "01711-000101" },
    { name: "Md. Kamrul Hasan", photo: "assets/images/teacher-ict.svg", role: { bn: "শিক্ষক প্রতিনিধি", en: "Teacher Representative" }, category: { bn: "শিক্ষক", en: "Faculty" }, phone: "01711-000103" },
    { name: "Mrs. Amena Khatun", photo: "assets/images/vice-principal.jpg", role: { bn: "সংরক্ষিত মহিলা অভিভাবক সদস্য", en: "Reserved Female Guardian Member" }, category: { bn: "অভিভাবক", en: "Guardian Rep" }, phone: "01911-000304" },
    { name: "Alhaj Md. Jahangir Alam", photo: "assets/images/staff-admin.svg", role: { bn: "দাতা সদস্য", en: "Donor Member" }, category: { bn: "দাতা", en: "Donor" }, phone: "01611-000405" }
  ],

  staff: [
    { name: "Mawlana Md. Habibur Rahman", photo: "assets/images/principal.jpg", role: "Principal / Head", type: "teacher", subject: "Al-Quran & Hadith", index: "IND-104218", qual: "Kamil, M.A", phone: "01711-000101" },
    { name: "Mst. Fatema Khatun", photo: "assets/images/vice-principal.jpg", role: "Vice Principal / GRS Officer", type: "teacher", subject: "Bangla", index: "IND-109842", qual: "M.A, B.Ed", phone: "01711-000102" },
    { name: "Md. Kamrul Hasan", photo: "assets/images/teacher-ict.svg", role: "Senior Teacher (ICT & RTI)", type: "teacher", subject: "ICT", index: "IND-112340", qual: "B.Sc in CSE", phone: "01711-000103" },
    { name: "Mawlana Tariqul Islam", photo: "assets/images/chairman.jpg", role: "Assistant Professor / Senior Teacher", type: "teacher", subject: "Arabic Literature", index: "IND-115809", qual: "Kamil (Hadith)", phone: "01711-000104" },
    { name: "Sadia Afrin", photo: "assets/images/female-teacher.jpg", role: "Assistant Teacher", type: "teacher", subject: "English", index: "IND-119022", qual: "M.A in English", phone: "01711-000105" },
    { name: "Md. Rafiqul Islam", photo: "assets/images/staff-admin.svg", role: "Office Assistant (EMIS Operator)", type: "staff", subject: "Admin & EMIS", index: "NTR-204112", qual: "B.Com, Dip-in-CS", phone: "01711-000106" },
    { name: "Md. Sohel Rana", photo: "assets/images/teacher-ict.svg", role: "Lab & Library Assistant", type: "staff", subject: "Library & ICT Lab", index: "NTR-204118", qual: "B.Sc, Lib-Dip", phone: "01711-000107" },
    { name: "Mst. Shirin Akter", photo: "assets/images/vice-principal.jpg", role: "Accounts & Stipend Coordinator", type: "staff", subject: "Accounts & HSP", index: "NTR-204125", qual: "M.Com (Accounting)", phone: "01711-000108" }
  ],

  students: [],
  routineSubjects: [],
  boardResults: [],

  sampleResults: {
    "101": { name: "Tanvir Ahmed", cls: "Class 10 / Dakhil", gpa: "5.00 (A+)", status: "Passed - 1st Merit" },
    "102": { name: "Nusrat Jahan", cls: "Class 10 / Dakhil", gpa: "4.89 (A)", status: "Passed - 4th Merit" },
    "103": { name: "Mahmudul Hasan", cls: "Alim / Class 11", gpa: "4.75 (A)", status: "Passed" }
  },

  rtiOfficer: {
    name: "Md. Kamrul Hasan",
    designation: "Senior Teacher (ICT)",
    phone: "01711-000103",
    email: "rti@institution.edu.bd",
    room: "Room 104 (Information Service Desk)"
  },
  grsOfficer: {
    name: "Mst. Fatema Khatun",
    designation: "Vice Principal / Assistant Head",
    phone: "01711-000102",
    email: "grs@institution.edu.bd",
    room: "Room 102 (Admin Block)"
  },

  govtPortals: [
    { label: "মাধ্যমিক ও উচ্চশিক্ষা অধিদপ্তর (DSHE)", url: "https://dshe.gov.bd" },
    { label: "EMIS পোর্টাল (DSHE)", url: "https://emis.gov.bd" },
    { label: "বাংলাদেশ মাদরাসা শিক্ষা বোর্ড (BMEB)", url: "https://bmeb.gov.bd" },
    { label: "মাদরাসা শিক্ষা অধিদপ্তর (DME)", url: "https://dme.gov.bd" },
    { label: "ব্যানবেইস (BANBEIS)", url: "https://banbeis.gov.bd" },
    { label: "শিক্ষা বোর্ড ফলাফল (Board Results)", url: "https://www.educationboardresults.gov.bd" }
  ],

  facilities: [
    {
      icon: "bi-pc-display",
      image: "assets/images/digital-lab.jpg",
      title: { bn: "শেখ রাসেল ডিজিটাল ল্যাব", en: "Digital Computer Lab" },
      desc: { bn: "২৫টি আধুনিক ডেস্কটপ, প্রজেক্টর ও হাই-স্পিড ইন্টারনেট।", en: "25 modern workstations, multimedia projector & broadband." }
    },
    {
      icon: "bi-eyedropper",
      image: "assets/images/science-lab.jpg",
      title: { bn: "আধুনিক বিজ্ঞানাগার", en: "Science Laboratory" },
      desc: { bn: "পদার্থ, রসায়ন ও জীববিজ্ঞান ব্যবহারিক ক্লাসের পূর্ণাঙ্গ সরঞ্জাম।", en: "Complete Physics, Chemistry & Biology practical equipment." }
    },
    {
      icon: "bi-book-half",
      image: "assets/images/library.jpg",
      title: { bn: "সমৃদ্ধ পাঠাগার", en: "Institutional Library" },
      desc: { bn: "৪,৫০০+ পাঠ্যবই, রেফারেন্স বই ও মুক্তিযুদ্ধ কর্নার।", en: "4,500+ books, journals & Liberation War reading corner." }
    },
    {
      icon: "bi-building",
      image: "assets/images/campus-hero.jpg",
      title: { bn: "নিরাপদ ও সবুজ ক্যাম্পাস", en: "Safe & Green Campus" },
      desc: { bn: "২৪ ঘণ্টা সিসিটিভি নজরদারি, খেলার মাঠ ও প্রশস্ত শ্রেণিকক্ষ।", en: "24/7 CCTV monitoring, spacious classrooms & green courtyard." }
    }
  ]
};
