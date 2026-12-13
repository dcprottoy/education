$(function () {
  const C = window.SCHOOL_CONFIG;
  let lang = C.defaultLang || "bn";
  let currentTab = "home";
  let currentNoticeCat = "all";
  let currentShiftFilter = "all";
  let activePresetKey = C.institutionType || "madrasa";
  let horizontalChartInst = null;
  let doughnutChartInst = null;
  let galleryItems = [];
  let galleryIndex = 0;

  const noticeModal = new bootstrap.Modal(document.getElementById("noticeModal"));
  const galleryModal = new bootstrap.Modal(document.getElementById("galleryModal"));

  if (typeof AOS !== "undefined") {
    AOS.init({ duration: 520, once: true, offset: 40 });
  }

  if (C.enableDemoSwitcher) {
    $("#sellerDemoDock").removeClass("d-none");
  }

  function applyPreset(presetKey) {
    activePresetKey = presetKey;
    const p = C.presets && C.presets[presetKey];
    if (!p) return;
    C.identity.badge = p.badge;
    C.identity.name = p.name;
    C.identity.address = p.address;
    C.identity.board = p.board;
    C.identity.eiin = p.eiin;
    C.identity.institutionCode = p.institutionCode;
    C.identity.mpoCode = p.mpoCode;
    C.identity.established = p.established;
    C.students = p.students;
    C.boardResults = p.boardResults;
    C.routineSubjects = p.routineSubjects;

    $(".demo-preset-btn").removeClass("active");
    $(`.demo-preset-btn[data-preset="${presetKey}"]`).addClass("active");
  }

  const I18N = {
    bn: {
      govStrip: "শিক্ষা মন্ত্রণালয় অনুমোদিত প্রতিষ্ঠান",
      boardLabel: "বোর্ড অধিভুক্তি",
      ctaAdmission: "অনলাইন ভর্তি",
      heroBtnApply: "অনলাইন ভর্তি আবেদন →",
      heroBtnProfile: "প্রতিষ্ঠান ও অনুমোদন",
      complianceBtn: "মাউশি ১১/১১",
      tickerLabel: "নোটিশ",
      noticeTitle: "অফিসিয়াল নোটিশ",
      quickResultTab: "তাৎক্ষণিক ফলাফল",
      quickResultHint: "নমুনা রোল নম্বর ব্যবহার করে দেখুন: 101, 102, বা 103",
      catAll: "সকল", catAdm: "ভর্তি", catExam: "পরীক্ষা", catStipend: "উপবৃত্তি", catGen: "সাধারণ",
      leadershipEyebrow: "প্রশাসন ও দিকনির্দেশনা",
      leadershipTitle: "প্রতিষ্ঠান প্রধান ও সভাপতির বাণী",
      leadershipSub: "স্বচ্ছ প্রশাসন, শৃঙ্খলা এবং প্রযুক্তিনির্ভর শিক্ষাব্যবস্থায় প্রতিশ্রুতিবদ্ধ",
      homeTeachersEyebrow: "শিক্ষকমণ্ডলী",
      homeTeachersTitle: "আমাদের অভিজ্ঞ শিক্ষকমণ্ডলী",
      homeTeachersSub: "বোর্ড অনুমোদিত দক্ষ শিক্ষকদের তত্ত্বাবধানে পাঠদান",
      viewAllFaculty: "সকল শিক্ষক",
      homeStaffEyebrow: "অফিস ও সহায়ক জনবল",
      homeStaffTitle: "প্রশাসনিক ও সহায়ক কর্মচারী",
      homeStaffSub: "ইএমআইএস, উপবৃত্তি সমন্বয়, পাঠাগার ও ক্যাম্পাস পরিচালনা",
      viewAllStaff: "সকল কর্মচারী",
      homeClassesEyebrow: "একাডেমিক প্রোগ্রাম",
      homeClassesTitle: "অনুমোদিত শ্রেণি ও শিফটসমূহ",
      homeClassesSub: "শিফট অনুযায়ী খুঁজুন অথবা সরাসরি ক্লাস রুটিন দেখুন",
      viewRoutinesBtn: "সম্পূর্ণ পরিসংখ্যান",
      analyticsTitle: "শিক্ষার্থী পরিসংখ্যান ও লিঙ্গ অনুপাত",
      studentOverview: "শ্রেণিভিত্তিক শিক্ষার্থী সংখ্যা",
      genderRatioTitle: "ছাত্র-ছাত্রী অনুপাত",
      facilitiesCarouselTitle: "ডিজিটাল ক্যাম্পাস ও সুবিধাদি",
      ctaBannerTag: "ভর্তি চলছে",
      ctaBannerTitle: "অনলাইন ভর্তি আবেদন করুন বা তথ্য সেবা কেন্দ্রে যোগাযোগ করুন",
      ctaBannerSub: "শিক্ষা মন্ত্রণালয়ের নীতিমালা অনুযায়ী দ্রুত ডিজিটাল নিবন্ধন।",
      nav: {
        home: "প্রথম পাতা",
        about: "পরিচিতি",
        admin: "কমিটি ও শিক্ষক",
        academic: "একাডেমিক",
        admission: "ভর্তি ও ফলাফল",
        grs: "তথ্য ও GRS"
      },
      quickInfoTitle: "প্রতিষ্ঠান ডসিয়ার",
      govtLinks: "সরকারি পোর্টাল",
      rtiDesk: "তথ্য ও অভিযোগ কেন্দ্র (GRS)",
      aboutTitle: "প্রতিষ্ঠানের ইতিহাস, লক্ষ্য ও উদ্দেশ্য",
      approvalTitle: "সরকারি পাঠদান অনুমতি, স্বীকৃতি ও এমপিও",
      committeeTitle: "ম্যানেজিং কমিটি / গভর্নিং বডি",
      staffTitle: "শিক্ষক ও কর্মচারী তালিকা",
      studentTableTitle: "শ্রেণি, শাখা ও লিঙ্গভিত্তিক শিক্ষার্থী সংখ্যা",
      routineTitle: "সাপ্তাহিক ক্লাস রুটিন",
      admissionTitle: "অনলাইন ভর্তি আবেদন / অনুসন্ধান",
      resultLookupTitle: "তাৎক্ষণিক ফলাফল অনুসন্ধান",
      boardResultTitle: "পাবলিক বোর্ড পরীক্ষার ফলাফল",
      rtiOfficerTitle: "তথ্য প্রদানকারী কর্মকর্তা (RTI)",
      grsOfficerTitle: "অভিযোগ নিষ্পত্তি কর্মকর্তা (GRS)",
      grsFormTitle: "অনলাইন অভিযোগ / মতামত দাখিল"
    },
    en: {
      govStrip: "Ministry of Education Approved Institution",
      boardLabel: "Board Affiliation",
      ctaAdmission: "Online Admission",
      heroBtnApply: "Apply Online Admission →",
      heroBtnProfile: "Approval & Profile",
      complianceBtn: "DSHE 11/11",
      tickerLabel: "NOTICE",
      noticeTitle: "Official Notice Board",
      quickResultTab: "Quick Result Lookup",
      quickResultHint: "Enter a student roll number (try sample rolls: 101, 102, or 103) for instant verification.",
      catAll: "All", catAdm: "Admission", catExam: "Exam", catStipend: "Stipend", catGen: "General",
      leadershipEyebrow: "INSTITUTIONAL GOVERNANCE",
      leadershipTitle: "Messages from Principal & Chairman",
      leadershipSub: "Committed to transparency, discipline, and modern education",
      homeTeachersEyebrow: "ACADEMIC FACULTY",
      homeTeachersTitle: "Meet Our Educators",
      homeTeachersSub: "Board-approved teachers shaping academic excellence",
      viewAllFaculty: "Full Directory",
      homeStaffEyebrow: "ADMINISTRATION & SUPPORT",
      homeStaffTitle: "Office & Support Staff",
      homeStaffSub: "EMIS operations, accounts, stipend coordination & library desk",
      viewAllStaff: "All Staff",
      homeClassesEyebrow: "ACADEMIC PROGRAMS",
      homeClassesTitle: "Approved Classes & Shifts",
      homeClassesSub: "Filter by shift or open any class routine instantly",
      viewRoutinesBtn: "Full Stats",
      analyticsTitle: "Enrollment Distribution & Gender Ratio",
      studentOverview: "Class-wise Student Strength",
      genderRatioTitle: "Overall Gender Ratio",
      facilitiesCarouselTitle: "Digital Campus & Facilities",
      ctaBannerTag: "ADMISSIONS OPEN",
      ctaBannerTitle: "Enroll Online or Connect With Our Information Desk",
      ctaBannerSub: "Fast digital pre-registration aligned with Ministry of Education admission rules.",
      nav: {
        home: "Home",
        about: "Profile",
        admin: "Committee & Staff",
        academic: "Academic",
        admission: "Admission & Results",
        grs: "RTI & GRS"
      },
      quickInfoTitle: "Institution Dossier",
      govtLinks: "Govt. Portals",
      rtiDesk: "RTI & Grievance Desk",
      aboutTitle: "Institution Profile, History & Mission",
      approvalTitle: "Govt. Approval, Recognition & MPO Status",
      committeeTitle: "Managing Committee / Governing Body",
      staffTitle: "Teachers & Staff Directory",
      studentTableTitle: "Class, Branch & Gender-wise Student Statistics",
      routineTitle: "Weekly Class Routine",
      admissionTitle: "Online Admission Inquiry",
      resultLookupTitle: "Instant Result Lookup",
      boardResultTitle: "Public Board Examination Results",
      rtiOfficerTitle: "Designated Information Officer (RTI)",
      grsOfficerTitle: "Grievance Redress Officer (GRS)",
      grsFormTitle: "Online Grievance / Feedback Submission"
    }
  };

  function switchTab(tabId) {
    currentTab = tabId;
    $(".tab-panel").removeClass("active");
    $("#tab-" + tabId).addClass("active");
    $(".editorial-nav-links .nav-link").removeClass("active");
    $(`.editorial-nav-links .nav-link[data-tab="${tabId}"]`).addClass("active");

    const $navCollapse = $("#mainNavbar");
    if ($navCollapse.hasClass("show")) {
      const bsCollapse = bootstrap.Collapse.getInstance($navCollapse[0]);
      if (bsCollapse) bsCollapse.hide();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initHeroCarousel() {
    const $heroOwl = $("#heroOwlCarousel");
    if ($heroOwl.hasClass("owl-loaded")) {
      $heroOwl.trigger("destroy.owl.carousel").removeClass("owl-loaded owl-hidden");
    }

    const slides = [
      { img: "assets/images/campus-hero.jpg", tag: lang === "bn" ? "ক্যাম্পাস" : "Campus", title: lang === "bn" ? "সবুজ ও আধুনিক একাডেমিক ভবন" : "Modern Green Academic Campus" },
      { img: "assets/images/digital-lab.jpg", tag: "ICT Lab", title: lang === "bn" ? "শেখ রাসেল ডিজিটাল কম্পিউটার ল্যাব" : "Digital ICT & Multimedia Lab" },
      { img: "assets/images/science-lab.jpg", tag: "Science Lab", title: lang === "bn" ? "ব্যবহারিক বিজ্ঞান গবেষণাগার" : "Practical Science Laboratory" },
      { img: "assets/images/library.jpg", tag: "Library", title: lang === "bn" ? "সমৃদ্ধ একাডেমিক পাঠাগার" : "Institutional Academic Library" }
    ];

    galleryItems = slides.map(s => ({ img: s.img, caption: s.title }));

    $heroOwl.html(slides.map((s, idx) => `
      <div class="item">
        <div class="hero-slide-v2 js-open-gallery" data-index="${idx}" data-img="${s.img}" data-caption="${s.title}">
          <img src="${s.img}" alt="${s.title}" />
          <div class="hero-slide-caption">
            <span class="badge rounded-pill bg-teal text-white align-self-start mb-2">${s.tag}</span>
            <h3 class="h6 fw-bold mb-0">${s.title}</h3>
          </div>
        </div>
      </div>
    `).join(""));

    $heroOwl.owlCarousel({
      items: 1, loop: true, autoplay: true, autoplayTimeout: 4200,
      autoplayHoverPause: true, smartSpeed: 650, dots: true, nav: false
    });
  }

  function initFacilitiesCarousel() {
    const $facOwl = $("#facilitiesOwlCarousel");
    if ($facOwl.hasClass("owl-loaded")) {
      $facOwl.trigger("destroy.owl.carousel").removeClass("owl-loaded owl-hidden");
    }

    $facOwl.html((C.facilities || []).map(f => `
      <div class="item h-100">
        <div class="facility-card-v2 js-open-gallery" data-img="${f.image}" data-caption="${f.title[lang]}">
          <div class="facility-thumb-v2">
            <img src="${f.image}" alt="${f.title[lang]}" />
            <span class="badge rounded-pill bg-dark bg-opacity-75 position-absolute top-0 end-0 m-2"><i class="bi bi-zoom-in me-1"></i>View</span>
          </div>
          <div class="p-3">
            <div class="d-flex align-items-center gap-2 mb-1">
              <span class="d-inline-flex align-items-center justify-content-center rounded-3 bg-teal-soft text-teal" style="width:30px;height:30px;">
                <i class="bi ${f.icon}"></i>
              </span>
              <h3 class="h6 fw-bold text-slate mb-0">${f.title[lang]}</h3>
            </div>
            <p class="small text-muted mb-0">${f.desc[lang]}</p>
          </div>
        </div>
      </div>
    `).join(""));

    $facOwl.owlCarousel({
      loop: true, margin: 18, autoplay: true, autoplayTimeout: 3800, autoplayHoverPause: true, dots: true, nav: false,
      responsive: { 0: { items: 1 }, 576: { items: 2 }, 992: { items: 3 } }
    });

    $(".owl-prev-fac").off("click").on("click", () => $facOwl.trigger("prev.owl.carousel"));
    $(".owl-next-fac").off("click").on("click", () => $facOwl.trigger("next.owl.carousel"));
  }

  function renderCharts(totalBoys, totalGirls) {
    if (typeof Chart === "undefined") return;

    const hCtx = document.getElementById("studentHorizontalChart");
    if (hCtx) {
      if (horizontalChartInst) horizontalChartInst.destroy();
      horizontalChartInst = new Chart(hCtx, {
        type: "bar",
        data: {
          labels: C.students.map(s => s.cls[lang]),
          datasets: [
            { label: lang === "bn" ? "ছাত্র (Boys)" : "Boys", data: C.students.map(s => s.boys), backgroundColor: "#0F172A", borderRadius: 4 },
            { label: lang === "bn" ? "ছাত্রী (Girls)" : "Girls", data: C.students.map(s => s.girls), backgroundColor: "#0D9488", borderRadius: 4 }
          ]
        },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: { stacked: true, grid: { color: "#F1F5F9" } },
            y: { stacked: true, grid: { display: false } }
          }
        }
      });
    }

    const dCtx = document.getElementById("genderDoughnutChart");
    if (dCtx) {
      if (doughnutChartInst) doughnutChartInst.destroy();
      doughnutChartInst = new Chart(dCtx, {
        type: "doughnut",
        data: {
          labels: [lang === "bn" ? "ছাত্র (Boys)" : "Boys", lang === "bn" ? "ছাত্রী (Girls)" : "Girls"],
          datasets: [{
            data: [totalBoys, totalGirls],
            backgroundColor: ["#0F172A", "#0D9488"],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "66%",
          plugins: { legend: { position: "bottom" } }
        }
      });
    }
  }

  function renderHomeClasses() {
    const filtered = C.students.map((r, idx) => ({ ...r, origIdx: idx }))
      .filter(r => currentShiftFilter === "all" || r.shiftType === currentShiftFilter);

    $("#homeClassesGrid").html(filtered.map(r => {
      const tot = r.boys + r.girls;
      const bPct = Math.round((r.boys / tot) * 100);
      const gPct = 100 - bPct;
      return `
        <div class="col-sm-6 col-lg-4">
          <div class="class-card-v2 d-flex flex-column justify-content-between gap-3">
            <div>
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="badge rounded-pill bg-teal-soft text-teal fw-bold">${r.shift}</span>
                <span class="small text-muted font-monospace">#0${r.origIdx + 1}</span>
              </div>
              <h3 class="h6 fw-bold text-slate mb-1">${r.cls[lang]}</h3>
              <div class="fs-4 fw-bold text-slate">${tot} <span class="small fw-normal text-muted">${lang === "bn" ? "শিক্ষার্থী" : "Students"}</span></div>
            </div>
            <div>
              <div class="d-flex justify-content-between small text-muted mb-1">
                <span>${lang === "bn" ? "ছাত্র" : "Boys"}: <strong>${r.boys}</strong> (${bPct}%)</span>
                <span>${lang === "bn" ? "ছাত্রী" : "Girls"}: <strong>${r.girls}</strong> (${gPct}%)</span>
              </div>
              <div class="class-ratio-bar mb-3">
                <div style="width:${bPct}%;background:#0F172A;"></div>
                <div style="width:${gPct}%;background:#0D9488;"></div>
              </div>
              <button type="button" class="btn btn-outline-dark btn-sm w-100 rounded-pill fw-semibold js-open-class-routine" data-class-idx="${r.origIdx}">
                <i class="bi bi-calendar3 me-1"></i>${lang === "bn" ? "ক্লাস রুটিন দেখুন →" : "Open Class Routine →"}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join(""));
  }

  function renderAll() {
    const T = I18N[lang];
    document.title = `${C.identity.name[lang]} | EIIN: ${C.identity.eiin}`;

    $("#topGovText").text(T.govStrip);
    $("#topEiin").text(`EIIN: ${C.identity.eiin}`);
    $("#topCode").text(`Code: ${C.identity.institutionCode}`);
    $("#topMpo").text(`MPO: ${C.identity.mpoCode}`);

    $("#instNameNav").text(C.identity.name[lang]);
    $("#instAddressNav").text(`${lang === "bn" ? "স্থাপিত" : "ESTD"} ${C.identity.established} · ${C.identity.address[lang]}`);

    $("#instBadge").text(C.identity.badge[lang]);
    $("#heroEstd").text(`${lang === "bn" ? "স্থাপিত" : "ESTD"} ${C.identity.established}`);
    $("#instName").text(C.identity.name[lang]);
    $("#heroDesc").text(C.leadership.head.message[lang]);
    $("#heroBtnApply").text(T.heroBtnApply);
    $("#heroBtnProfile").text(T.heroBtnProfile);
    $("#boardLabel").text(T.boardLabel);
    $("#instBoard").text(C.identity.board[lang]);

    $("#ctaAdmission").text(T.ctaAdmission);
    $("#tickerLabel").text(T.tickerLabel);

    $(".editorial-nav-links .nav-link").each(function () {
      $(this).text(T.nav[$(this).data("tab")]);
    });

    $("[data-t]").each(function () {
      const k = $(this).attr("data-t");
      if (T[k]) $(this).text(T[k]);
    });

    const tickerHtml = C.notices.map(n =>
      `<button type="button" class="ticker-item js-open-notice" data-id="${n.id}"><span class="text-teal">●</span> [${n.date}] ${n.title[lang]}</button>`
    ).join("");
    $("#tickerTrack").html(tickerHtml + tickerHtml);

    const totalBoys = C.students.reduce((s, r) => s + r.boys, 0);
    const totalGirls = C.students.reduce((s, r) => s + r.girls, 0);
    const totalStudents = totalBoys + totalGirls;
    const latestRes = C.boardResults[0];
    const passPct = ((latestRes.passed / latestRes.appeared) * 100).toFixed(1) + "%";

    $("#floatPassLabel").text(lang === "bn" ? "বোর্ড পাশের হার" : "Board Pass Rate");
    $("#floatPassVal").text(passPct);
    $("#floatStuLabel").text(lang === "bn" ? "মোট শিক্ষার্থী" : "Enrolled Students");
    $("#floatStuVal").text(totalStudents);

    $("#kpiGrid").html([
      { cls: "", icon: "bi-mortarboard-fill", label: lang === "bn" ? "মোট শিক্ষার্থী" : "Total Students", val: totalStudents, sub: `${lang === "bn" ? "ছাত্র" : "Boys"}: ${totalBoys} · ${lang === "bn" ? "ছাত্রী" : "Girls"}: ${totalGirls}` },
      { cls: "accent-navy", icon: "bi-people-fill", label: lang === "bn" ? "শিক্ষক ও কর্মচারী" : "Faculty & Staff", val: C.staff.length, sub: lang === "bn" ? "বোর্ড ও এমপিওভুক্ত" : "Approved & MPO Posts" },
      { cls: "accent-gold", icon: "bi-award-fill", label: `${latestRes.exam} ${latestRes.year}`, val: passPct, sub: `GPA-5.00: ${latestRes.gpa5}` },
      { cls: "accent-rose", icon: "bi-building-check", label: "EIIN / EMIS", val: C.identity.eiin, sub: lang === "bn" ? "স্বীকৃতি নবায়নকৃত" : "Board Recognized" }
    ].map(k => `
      <div class="col-6 col-lg-3">
        <div class="kpi-top-card ${k.cls} h-100 d-flex justify-content-between align-items-start gap-2">
          <div>
            <div class="small text-muted fw-medium">${k.label}</div>
            <div class="fs-3 fw-bold text-slate my-1">${k.val}</div>
            <div class="small text-muted">${k.sub}</div>
          </div>
          <i class="bi ${k.icon} fs-4 text-teal opacity-75"></i>
        </div>
      </div>
    `).join(""));

    $("#leadershipCards").html([C.leadership.head, C.leadership.chair].map(person => `
      <div class="col-md-6" data-aos="fade-up">
        <div class="leader-editorial-card d-flex flex-column justify-content-between">
          <div>
            <span class="badge rounded-pill bg-white border text-teal fw-bold px-3 py-1 mb-3">${person.title[lang]}</span>
            <p class="text-slate mb-4 lh-lg">"${person.message[lang]}"</p>
          </div>
          <div class="d-flex align-items-center gap-3 pt-3 border-top">
            <img src="${person.photo}" alt="${person.name[lang]}" class="leader-circle-img js-open-gallery" data-img="${person.photo}" data-caption="${person.name[lang]}" />
            <div>
              <div class="fw-bold text-slate">${person.name[lang]}</div>
              <div class="small text-muted">${person.title[lang]}</div>
            </div>
          </div>
        </div>
      </div>
    `).join(""));

    // Home Teachers (Circular Portrait Portfolio)
    const teachers = C.staff.filter(s => s.type === "teacher").slice(0, 4);
    $("#homeTeachersGrid").html(teachers.map(t => `
      <div class="col-sm-6 col-lg-3" data-aos="fade-up">
        <div class="teacher-circle-card d-flex flex-column justify-content-between">
          <div>
            <img src="${t.photo}" alt="${t.name}" class="teacher-ring-img mb-3 js-open-gallery" data-img="${t.photo}" data-caption="${t.name} — ${t.role}" />
            <div><span class="badge rounded-pill bg-teal-soft text-teal mb-2">${t.subject}</span></div>
            <h3 class="h6 fw-bold text-slate mb-1">${t.name}</h3>
            <div class="small text-teal fw-semibold">${t.role}</div>
            <div class="small text-muted mt-1">${t.qual}</div>
          </div>
          <div class="pt-3 mt-3 border-top d-flex align-items-center justify-content-between gap-2">
            <span class="small font-monospace text-muted">${t.index}</span>
            <a href="tel:${t.phone}" class="call-pill"><i class="bi bi-telephone-fill text-teal"></i>${t.phone}</a>
          </div>
        </div>
      </div>
    `).join(""));

    // Home Staff (Midnight Tiles)
    const supportStaff = C.staff.filter(s => s.type === "staff");
    $("#homeStaffGrid").html(supportStaff.map(s => `
      <div class="col-md-6 col-lg-4">
        <div class="staff-tile-v2 d-flex align-items-center gap-3">
          <img src="${s.photo}" alt="${s.name}" class="staff-tile-img js-open-gallery" data-img="${s.photo}" data-caption="${s.name} — ${s.role}" />
          <div class="min-w-0 flex-grow-1">
            <span class="badge rounded-pill bg-light text-slate border mb-1">${s.subject}</span>
            <div class="fw-bold text-slate small text-truncate">${s.name}</div>
            <div class="small text-muted text-truncate">${s.role}</div>
            <div class="mt-2 d-flex align-items-center justify-content-between gap-2">
              <span class="small font-monospace text-muted">${s.index}</span>
              <a href="tel:${s.phone}" class="call-pill"><i class="bi bi-telephone-fill text-teal"></i>${s.phone}</a>
            </div>
          </div>
        </div>
      </div>
    `).join(""));

    $("#quickInfoList").html([
      ["EIIN", C.identity.eiin],
      [lang === "bn" ? "প্রতিষ্ঠান কোড" : "Code", C.identity.institutionCode],
      [lang === "bn" ? "এমপিও কোড" : "MPO Code", C.identity.mpoCode],
      [lang === "bn" ? "শিফট" : "Shifts", C.identity.shifts[lang]],
      [lang === "bn" ? "ফোন" : "Phone", C.identity.phone],
      [lang === "bn" ? "ইমেইল" : "Email", C.identity.email]
    ].map(([k, v]) => `
      <div class="d-flex justify-content-between py-2 border-bottom small">
        <span class="text-muted">${k}</span>
        <strong class="text-slate">${v}</strong>
      </div>
    `).join(""));

    $("#govtPortalsList").html(C.govtPortals.map(p =>
      `<a class="portal-link-v2" href="${p.url}" target="_blank" rel="noopener noreferrer"><span>${p.label}</span><i class="bi bi-arrow-up-right text-teal"></i></a>`
    ).join(""));

    $("#sidebarRtiSummary").html(`
      <div><strong>RTI:</strong> ${C.rtiOfficer.name} (${C.rtiOfficer.phone})</div>
      <div><strong>GRS:</strong> ${C.grsOfficer.name} (${C.grsOfficer.phone})</div>
    `);

    $("#profileHistory").text(C.profile.history[lang]);
    $("#profileVision").text(C.profile.vision[lang]);
    $("#profileMission").text(C.profile.mission[lang]);

    $("#approvalBody").html(C.approvals.map(a => `
      <tr>
        <td class="fw-semibold">${a.doc}</td>
        <td><span class="badge bg-ivory text-slate border font-monospace">${a.memo}</span></td>
        <td class="text-muted">${a.issue}</td>
        <td class="text-muted">${a.valid}</td>
        <td><span class="badge rounded-pill bg-teal-soft text-teal px-3">${a.status}</span></td>
      </tr>
    `).join(""));

    $("#committeeTenure").text(C.committeeTenure[lang]);
    $("#committeeBody").html(C.committee.map((m, i) => `
      <tr>
        <td class="text-muted fw-semibold">0${i + 1}</td>
        <td>
          <div class="d-flex align-items-center gap-3">
            <img src="${m.photo}" alt="${m.name}" class="table-avatar js-open-gallery" data-img="${m.photo}" data-caption="${m.name} — ${m.role[lang]}" />
            <div>
              <div class="fw-bold text-slate">${m.name}</div>
              <div class="small text-muted">${lang === "bn" ? "বোর্ড অনুমোদিত সদস্য" : "Approved Board Member"}</div>
            </div>
          </div>
        </td>
        <td><span class="badge rounded-pill bg-teal-soft text-teal px-3 py-2 fw-semibold">${m.role[lang]}</span></td>
        <td><span class="badge rounded-pill bg-ivory text-muted border px-3">${m.category[lang]}</span></td>
        <td class="text-end"><a href="tel:${m.phone}" class="call-pill"><i class="bi bi-telephone-fill text-teal"></i>${m.phone}</a></td>
      </tr>
    `).join(""));

    $("#studentBody").html(C.students.map(r => `
      <tr>
        <td class="fw-semibold">${r.cls[lang]}</td>
        <td class="text-muted">${r.shift}</td>
        <td class="text-end">${r.boys}</td>
        <td class="text-end">${r.girls}</td>
        <td class="text-end fw-bold">${r.boys + r.girls}</td>
      </tr>
    `).join(""));

    $("#studentFoot").html(`
      <tr>
        <td colspan="2">${lang === "bn" ? "সর্বমোট শিক্ষার্থী" : "Grand Total"}</td>
        <td class="text-end">${totalBoys}</td>
        <td class="text-end">${totalGirls}</td>
        <td class="text-end">${totalStudents}</td>
      </tr>
    `);

    const opts = C.students.map((r, i) => `<option value="${i}">${r.cls[lang]}</option>`).join("");
    $("#routineClassSelect").html(opts);
    $("#admClass").html(opts);

    $("#boardResultBody").html(C.boardResults.map(r => `
      <tr>
        <td class="fw-bold">${r.year}</td>
        <td class="text-muted">${r.exam}</td>
        <td class="text-end">${r.appeared}</td>
        <td class="text-end">${r.passed}</td>
        <td class="text-end"><span class="badge rounded-pill bg-warning-subtle text-warning-emphasis px-2">${r.gpa5}</span></td>
        <td class="text-end"><span class="badge rounded-pill bg-teal-soft text-teal fw-bold px-3">${((r.passed / r.appeared) * 100).toFixed(2)}%</span></td>
      </tr>
    `).join(""));

    $("#rtiCardBody").html(`
      <p class="mb-1"><strong>${C.rtiOfficer.name}</strong> — ${C.rtiOfficer.designation}</p>
      <p class="mb-1">Mobile: ${C.rtiOfficer.phone} · Email: ${C.rtiOfficer.email}</p>
      <p class="mb-0 text-muted">Office: ${C.rtiOfficer.room}</p>
    `);

    $("#grsCardBody").html(`
      <p class="mb-1"><strong>${C.grsOfficer.name}</strong> — ${C.grsOfficer.designation}</p>
      <p class="mb-1">Mobile: ${C.grsOfficer.phone} · Email: ${C.grsOfficer.email}</p>
      <p class="mb-0 text-muted">Office: ${C.grsOfficer.room}</p>
    `);

    $("#complianceGrid").html([
      "1. Institutional Profile & EIIN Display", "2. Govt. Approval & Board Recognition",
      "3. Class & Gender Student Statistics", "4. Branch & Shift Breakdown",
      "5. Class Routine, Syllabus & Holidays", "6. Notice Board, Exam & Results",
      "7. Teachers & Staff Directory", "8. Managing Committee / Governing Body",
      "9. MPO / Nationalization Details", "10. Information Service Center (RTI)",
      "11. Grievance Redress Officer (GRS)"
    ].map(item => `
      <div class="col-sm-6">
        <div class="p-2 rounded-3 bg-teal-soft text-teal small fw-semibold">
          <i class="bi bi-check-circle-fill me-1"></i>${item}
        </div>
      </div>
    `).join(""));

    $("#footerInstName").text(C.identity.name[lang]);
    $("#footerAddress").text(C.identity.address[lang]);
    $("#footerContact").html(`Phone: ${C.identity.phone}<br>Email: ${C.identity.email}<br>Web: ${C.identity.website}`);
    $("#footerMeta").text(`EIIN: ${C.identity.eiin} · Code: ${C.identity.institutionCode} · MPO: ${C.identity.mpoCode}`);
    $("#footerCopy").text(`© ${new Date().getFullYear()} ${C.identity.name.en}.`);

    renderNotices();
    renderStaff();
    renderHomeClasses();
    renderRoutine();
    initHeroCarousel();
    initFacilitiesCarousel();
    renderCharts(totalBoys, totalGirls);
  }

  function renderNotices() {
    const q = $("#noticeSearch").val().trim().toLowerCase();
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const list = C.notices.filter(n =>
      (currentNoticeCat === "all" || n.category === currentNoticeCat) &&
      (!q || n.title[lang].toLowerCase().includes(q) || n.memo.toLowerCase().includes(q))
    );

    $("#noticeList").html(list.length ? list.map(n => {
      const parts = n.date.split("-");
      const day = parts[2] || "01";
      const mon = months[Math.max(0, Number(parts[1]) - 1)] || "DEC";
      return `
        <div class="notice-row-v2 d-flex align-items-center justify-content-between gap-3">
          <div class="d-flex align-items-center gap-3 min-w-0">
            <div class="date-chip-v2">
              <span class="fw-bold fs-6">${day}</span>
              <span style="font-size:10px;font-weight:700;">${mon}</span>
            </div>
            <div class="min-w-0">
              <div class="d-flex align-items-center gap-2 mb-1 small text-muted">
                <span class="badge rounded-pill bg-teal-soft text-teal text-uppercase">${n.category}</span>
                <span class="font-monospace">${n.memo}</span>
              </div>
              <a href="#" class="fw-bold text-slate text-decoration-none d-block text-truncate js-open-notice" data-id="${n.id}">${n.title[lang]}</a>
            </div>
          </div>
          <button type="button" class="btn btn-sm btn-outline-dark rounded-pill px-3 flex-shrink-0 js-open-notice" data-id="${n.id}">
            ${lang === "bn" ? "পড়ুন" : "Read"}
          </button>
        </div>
      `;
    }).join("") : `<div class="p-4 text-center small text-muted">No matching notices found.</div>`);
  }

  function renderStaff() {
    const filter = $("#staffFilter").val();
    const q = $("#staffSearch").val().trim().toLowerCase();
    const list = C.staff.filter(s =>
      (filter === "all" || s.type === filter) &&
      (!q || s.name.toLowerCase().includes(q) || s.subject.toLowerCase().includes(q) || s.role.toLowerCase().includes(q))
    );

    $("#staffGrid").html(list.length ? list.map(s => `
      <div class="col-md-6 col-lg-4">
        <div class="staff-card-modern d-flex flex-column justify-content-between gap-3">
          <div class="d-flex align-items-start gap-3">
            <img src="${s.photo}" alt="${s.name}" class="staff-photo js-open-gallery" data-img="${s.photo}" data-caption="${s.name} — ${s.role}" />
            <div class="min-w-0">
              <span class="badge rounded-pill bg-teal-soft text-teal mb-1">${s.subject}</span>
              <div class="fw-bold text-slate lh-sm">${s.name}</div>
              <div class="small text-teal fw-semibold mt-1">${s.role}</div>
              <div class="small text-muted">${s.qual}</div>
            </div>
          </div>
          <div class="pt-2 border-top d-flex align-items-center justify-content-between gap-2">
            <span class="badge bg-ivory text-muted border font-monospace">${s.index}</span>
            <a href="tel:${s.phone}" class="call-pill"><i class="bi bi-telephone-fill text-teal"></i>${s.phone}</a>
          </div>
        </div>
      </div>
    `).join("") : `<div class="col-12 text-center py-4 small text-muted">No matching personnel found.</div>`);

    $("#staffTableBody").html(list.length ? list.map(s => `
      <tr>
        <td>
          <div class="d-flex align-items-center gap-3">
            <img src="${s.photo}" alt="${s.name}" class="table-avatar js-open-gallery" data-img="${s.photo}" data-caption="${s.name} — ${s.role}" />
            <div>
              <div class="fw-bold text-slate">${s.name}</div>
              <div class="small text-muted">${s.qual}</div>
            </div>
          </div>
        </td>
        <td class="fw-semibold text-teal">${s.role}</td>
        <td><span class="badge rounded-pill bg-teal-soft text-teal px-3">${s.subject}</span></td>
        <td><span class="badge bg-ivory text-slate border font-monospace">${s.index}</span></td>
        <td class="text-end"><a href="tel:${s.phone}" class="call-pill"><i class="bi bi-telephone-fill text-teal"></i>${s.phone}</a></td>
      </tr>
    `).join("") : `<tr><td colspan="5" class="text-center py-4 text-muted">No matching personnel found.</td></tr>`);
  }

  function renderRoutine() {
    const subs = C.routineSubjects;
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];
    const periods = ["1st (10:00)", "2nd (10:45)", "3rd (11:30)", "4th (12:15)", "5th (01:30)"];
    let html = `<thead><tr><th>Day / Period</th>${periods.map(p => `<th>${p}</th>`).join("")}</tr></thead><tbody>`;
    days.forEach((d, di) => {
      html += `<tr><td class="fw-bold">${d}</td>${periods.map((_, pi) => `<td><span class="badge bg-ivory text-slate border fw-medium px-2 py-1">${subs[(di + pi) % subs.length]}</span></td>`).join("")}</tr>`;
    });
    html += "</tbody>";
    $("#routineTable").html(html);
  }

  function formatResultHtml(roll) {
    const res = C.sampleResults[roll];
    if (!res) return `<span class="text-danger fw-semibold">Roll "${roll}" not found. Try 101, 102, or 103.</span>`;
    return `<strong class="text-teal">${res.name}</strong> (Roll: ${roll})<br>Class: ${res.cls} · GPA: <strong>${res.gpa}</strong><br><span class="badge rounded-pill bg-teal-soft text-teal mt-1">${res.status}</span>`;
  }

  // Events
  $(document).on("click", ".js-tab-trigger", function (e) {
    e.preventDefault();
    const tab = $(this).data("tab");
    if (tab) switchTab(tab);
  });

  $(document).on("click", ".js-open-class-routine", function () {
    const idx = $(this).data("class-idx");
    switchTab("academic");
    $("#routineClassSelect").val(idx);
    renderRoutine();
  });

  $(document).on("click", ".btn-lang-navy", function () {
    lang = $(this).data("lang");
    $(".btn-lang-navy").removeClass("active");
    $(this).addClass("active");
    renderAll();
  });

  $(document).on("click", ".demo-preset-btn", function () {
    applyPreset($(this).data("preset"));
    renderAll();
  });

  $("#closeDemoDock").on("click", () => $("#sellerDemoDock").addClass("d-none"));

  $(document).on("click", ".notice-pill", function () {
    currentNoticeCat = $(this).data("cat");
    $(".notice-pill").removeClass("active");
    $(this).addClass("active");
    renderNotices();
  });

  $(document).on("click", ".btn-shift-filter", function () {
    currentShiftFilter = $(this).data("shift");
    $(".btn-shift-filter").removeClass("active");
    $(this).addClass("active");
    renderHomeClasses();
  });

  $(document).on("click", ".btn-view-mode", function () {
    const mode = $(this).data("view");
    $(".btn-view-mode").removeClass("active");
    $(this).addClass("active");
    if (mode === "table") {
      $("#staffCardsWrap").addClass("d-none");
      $("#staffTableWrap").removeClass("d-none");
    } else {
      $("#staffTableWrap").addClass("d-none");
      $("#staffCardsWrap").removeClass("d-none");
    }
  });

  $(document).on("click", ".js-open-notice", function (e) {
    e.preventDefault();
    const id = Number($(this).data("id"));
    const n = C.notices.find(x => x.id === id);
    if (!n) return;
    $("#modalMeta").text(`${n.category.toUpperCase()} · ${n.date} · ${n.memo}`);
    $("#modalTitle").text(n.title[lang]);
    $("#modalBody").text(n.body[lang]);
    noticeModal.show();
  });

  function showGallerySlide(idx) {
    if (!galleryItems.length) return;
    galleryIndex = (idx + galleryItems.length) % galleryItems.length;
    const item = galleryItems[galleryIndex];
    $("#galleryModalImg").attr("src", item.img);
    $("#galleryModalCaption").text(item.caption);
  }

  $(document).on("click", ".js-open-gallery", function () {
    const idxAttr = $(this).data("index");
    if (typeof idxAttr !== "undefined") {
      showGallerySlide(Number(idxAttr));
    } else {
      const img = $(this).data("img");
      const caption = $(this).data("caption") || "Campus Photo";
      const found = galleryItems.findIndex(x => x.img === img);
      if (found >= 0) showGallerySlide(found);
      else {
        $("#galleryModalImg").attr("src", img);
        $("#galleryModalCaption").text(caption);
      }
    }
    galleryModal.show();
  });

  $("#galleryPrevBtn").on("click", () => showGallerySlide(galleryIndex - 1));
  $("#galleryNextBtn").on("click", () => showGallerySlide(galleryIndex + 1));
  $("#noticeSearch").on("input", renderNotices);
  $("#staffFilter").on("change", renderStaff);
  $("#staffSearch").on("input", renderStaff);
  $("#routineClassSelect").on("change", renderRoutine);

  $("#btnLookupResult").on("click", () => $("#resultBox").html(formatResultHtml($("#resultRoll").val().trim())));
  $("#btnHomeResultLookup").on("click", () => $("#homeResultBox").html(formatResultHtml($("#homeResultRoll").val().trim())));

  $("#admissionForm").on("submit", function (e) {
    e.preventDefault();
    const tracking = "ADM-" + Math.floor(100000 + Math.random() * 900000);
    $("#admSuccess").text(`Application received! Tracking ID: ${tracking}.`).removeClass("d-none");
    this.reset();
  });

  $("#grsForm").on("submit", function (e) {
    e.preventDefault();
    const ticket = "GRS-" + Math.floor(10000 + Math.random() * 90000);
    $("#grsSuccess").text(`Complaint logged under Ticket ${ticket}.`).removeClass("d-none");
    this.reset();
  });

  // Boot
  applyPreset(activePresetKey);
  $(".btn-lang-navy").removeClass("active");
  $(`.btn-lang-navy[data-lang="${lang}"]`).addClass("active");
  renderAll();
  switchTab(currentTab);
});
