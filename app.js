$(function () {
  const C = window.SCHOOL_CONFIG;
  let lang = C.defaultLang || "bn";
  let currentTab = "home";
  let currentNoticeCat = "all";
  let activePresetKey = C.institutionType || "madrasa";
  let studentChartInst = null;
  let resultChartInst = null;
  let galleryItems = [];
  let galleryIndex = 0;

  const noticeModal = new bootstrap.Modal(document.getElementById("noticeModal"));
  const galleryModal = new bootstrap.Modal(document.getElementById("galleryModal"));

  if (C.theme) {
    const root = document.documentElement.style;
    if (C.theme.primary) root.setProperty("--bd-primary", C.theme.primary);
    if (C.theme.primaryDark) root.setProperty("--bd-primary-dark", C.theme.primaryDark);
    if (C.theme.accent) root.setProperty("--bd-accent", C.theme.accent);
    if (C.theme.gold) root.setProperty("--bd-gold", C.theme.gold);
  }

  if (typeof AOS !== "undefined") {
    AOS.init({ duration: 550, once: true, offset: 40 });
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
      tickerLabel: "সর্বশেষ নোটিশ",
      noticeEyebrow: "অফিসিয়াল আপডেট",
      noticeTitle: "অফিসিয়াল নোটিশ বোর্ড",
      catAll: "সকল", catAdm: "ভর্তি", catExam: "পরীক্ষা", catStipend: "উপবৃত্তি", catGen: "সাধারণ",
      leadershipEyebrow: "পরিচালনা ও দিকনির্দেশনা",
      leadershipTitle: "প্রতিষ্ঠান প্রধান ও সভাপতির বাণী",
      leadershipSub: "স্বচ্ছ প্রশাসন, শৃঙ্খলা এবং আধুনিক প্রযুক্তিনির্ভর শিক্ষাব্যবস্থায় প্রতিশ্রুতিবদ্ধ",
      analyticsTitle: "শিক্ষার্থী পরিসংখ্যান ও বোর্ড ফলাফল বিশ্লেষণ",
      homeTeachersEyebrow: "শিক্ষকমণ্ডলী",
      homeTeachersTitle: "আমাদের নিবেদিতপ্রাণ শিক্ষকমণ্ডলী",
      homeTeachersSub: "অভিজ্ঞ ও বোর্ড অনুমোদিত শিক্ষকদের তত্ত্বাবধানে মানসম্মত পাঠদান",
      viewAllFaculty: "সকল শিক্ষক দেখুন",
      homeStaffEyebrow: "অফিস ও সহায়ক জনবল",
      homeStaffTitle: "প্রশাসনিক কর্মকর্তা ও কর্মচারীবৃন্দ",
      homeStaffSub: "ইএমআইএস, উপবৃত্তি সমন্বয়, পাঠাগার ও ক্যাম্পাস পরিচালনা টিম",
      viewAllStaff: "সকল কর্মচারী",
      homeClassesEyebrow: "শ্রেণি ও শিফটসমূহ",
      homeClassesTitle: "অনুমোদিত শ্রেণি ও একাডেমিক বিভাগ",
      homeClassesSub: "সাপ্তাহিক ক্লাস রুটিন ও শিক্ষার্থী সংখ্যা দেখতে শ্রেণির উপর ক্লিক করুন",
      viewRoutinesBtn: "রুটিন ও পরিসংখ্যান",
      facilitiesCarouselTitle: "ক্যাম্পাস সুবিধা ও ডিজিটাল কার্যক্রম",
      ctaBannerTag: "ভর্তি ও ফলাফল",
      ctaBannerTitle: "অনলাইন ভর্তি আবেদন বা ডিজিটাল ফলাফল দেখতে প্রস্তুত?",
      ctaBannerSub: "মাত্র ১ মিনিটে ভর্তি অনুসন্ধান জমা দিন অথবা রোল নম্বর দিয়ে তাৎক্ষণিক ফলাফল দেখুন।",
      nav: {
        home: "প্রথম পাতা",
        about: "পরিচিতি",
        admin: "কমিটি ও শিক্ষক",
        academic: "একাডেমিক",
        admission: "ভর্তি ও ফলাফল",
        grs: "তথ্য ও GRS"
      },
      studentOverview: "শ্রেণি ও লিঙ্গভিত্তিক শিক্ষার্থী সংখ্যা (EMIS)",
      quickInfoTitle: "এক নজরে প্রতিষ্ঠান",
      govtLinks: "সরকারি ও শিক্ষা পোর্টাল",
      rtiDesk: "তথ্য সেবা ও অভিযোগ কেন্দ্র",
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
      tickerLabel: "LIVE NOTICE",
      noticeEyebrow: "OFFICIAL UPDATES",
      noticeTitle: "Official Notice Board",
      catAll: "All", catAdm: "Admission", catExam: "Exam", catStipend: "Stipend", catGen: "General",
      leadershipEyebrow: "GOVERNANCE & VISION",
      leadershipTitle: "Messages from Institutional Leadership",
      leadershipSub: "Dedicated to transparent governance, academic discipline, and modern learning",
      analyticsTitle: "Student Enrollment & Board Exam Performance",
      homeTeachersEyebrow: "ACADEMIC FACULTY",
      homeTeachersTitle: "Meet Our Dedicated Teachers",
      homeTeachersSub: "Experienced, board-approved educators guiding every student",
      viewAllFaculty: "Full Faculty Directory",
      homeStaffEyebrow: "ADMIN & OPERATIONS",
      homeStaffTitle: "Office & Support Staff",
      homeStaffSub: "EMIS, stipend coordination, library & campus operations team",
      viewAllStaff: "View All Staff",
      homeClassesEyebrow: "CURRICULUM & SHIFTS",
      homeClassesTitle: "Approved Classes & Academic Tracks",
      homeClassesSub: "Click any class to inspect its weekly routine and enrollment ratio",
      viewRoutinesBtn: "Routines & Stats",
      facilitiesCarouselTitle: "Modern Facilities & Digital Campus",
      ctaBannerTag: "ADMISSIONS & RESULTS",
      ctaBannerTitle: "Ready to Apply or Verify Student Results Online?",
      ctaBannerSub: "Submit an online admission inquiry in 60 seconds or check instant digital marksheets using Roll Number.",
      nav: {
        home: "Home",
        about: "Profile",
        admin: "Committee & Staff",
        academic: "Academic",
        admission: "Admission & Results",
        grs: "RTI & GRS"
      },
      studentOverview: "Class & Gender Student Enrollment (EMIS)",
      quickInfoTitle: "Institution At a Glance",
      govtLinks: "Govt. & Education Portals",
      rtiDesk: "Information & Grievance Desk",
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
    $(".navbar-nav .nav-link").removeClass("active");
    $(`.navbar-nav .nav-link[data-tab="${tabId}"]`).addClass("active");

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
      {
        img: "assets/images/campus-hero.jpg",
        badge: lang === "bn" ? "ক্যাম্পাস" : "Campus",
        title: lang === "bn" ? "সবুজ ও নিরাপদ একাডেমিক ক্যাম্পাস" : "Green & Safe Academic Campus",
        sub: `EIIN: ${C.identity.eiin} · ${C.identity.shifts[lang]}`
      },
      {
        img: "assets/images/digital-lab.jpg",
        badge: lang === "bn" ? "ডিজিটাল ল্যাব" : "ICT Lab",
        title: lang === "bn" ? "শেখ রাসেল ডিজিটাল কম্পিউটার ল্যাব" : "Digital ICT & Multimedia Lab",
        sub: lang === "bn" ? "আধুনিক কম্পিউটার ও প্রজেক্টর প্রশিক্ষণ" : "Modern computers & broadband training"
      },
      {
        img: "assets/images/science-lab.jpg",
        badge: lang === "bn" ? "বিজ্ঞানাগার" : "Science Lab",
        title: lang === "bn" ? "ব্যবহারিক বিজ্ঞান গবেষণাগার" : "Modern Science Laboratory",
        sub: `${C.boardResults[0].exam} ${C.boardResults[0].year} · GPA-5: ${C.boardResults[0].gpa5}`
      },
      {
        img: "assets/images/library.jpg",
        badge: lang === "bn" ? "পাঠাগার" : "Library",
        title: lang === "bn" ? "সমৃদ্ধ একাডেমিক পাঠাগার" : "Institutional Academic Library",
        sub: lang === "bn" ? "৪,৫০০+ পাঠ্য ও রেফারেন্স বই" : "4,500+ textbooks & journals"
      }
    ];

    galleryItems = slides.map(s => ({ img: s.img, caption: `${s.title} — ${s.sub}` }));

    $heroOwl.html(slides.map((s, idx) => `
      <div class="item">
        <div class="hero-slide-card js-open-gallery" data-index="${idx}" data-img="${s.img}" data-caption="${s.title}">
          <img src="${s.img}" alt="${s.title}" />
          <div class="hero-slide-overlay">
            <div class="d-flex justify-content-between align-items-start">
              <span class="badge rounded-pill bg-success">${s.badge}</span>
              <span class="badge rounded-pill bg-dark bg-opacity-75"><i class="bi bi-arrows-fullscreen me-1"></i>Preview</span>
            </div>
            <div>
              <div class="fw-bold text-white">${s.title}</div>
              <div class="small text-warning font-monospace">${s.sub}</div>
            </div>
          </div>
        </div>
      </div>
    `).join(""));

    $heroOwl.owlCarousel({
      items: 1,
      loop: true,
      autoplay: true,
      autoplayTimeout: 4200,
      autoplayHoverPause: true,
      smartSpeed: 650,
      dots: true,
      nav: false
    });
  }

  function initFacilitiesCarousel() {
    const $facOwl = $("#facilitiesOwlCarousel");
    if ($facOwl.hasClass("owl-loaded")) {
      $facOwl.trigger("destroy.owl.carousel").removeClass("owl-loaded owl-hidden");
    }

    const list = C.facilities || [];
    $facOwl.html(list.map(f => `
      <div class="item h-100">
        <div class="facility-slide js-open-gallery" data-img="${f.image}" data-caption="${f.title[lang]}">
          <div class="facility-thumb">
            <img src="${f.image}" alt="${f.title[lang]}" />
            <span class="badge rounded-pill bg-dark bg-opacity-75 position-absolute top-0 end-0 m-2">
              <i class="bi bi-zoom-in me-1"></i>View
            </span>
          </div>
          <div class="p-3">
            <div class="d-flex align-items-center gap-2 mb-1">
              <span class="d-inline-flex align-items-center justify-content-center rounded-3 bg-success-subtle text-success" style="width:32px;height:32px;">
                <i class="bi ${f.icon}"></i>
              </span>
              <h3 class="h6 fw-bold text-dark mb-0">${f.title[lang]}</h3>
            </div>
            <p class="small text-secondary mb-0">${f.desc[lang]}</p>
          </div>
        </div>
      </div>
    `).join(""));

    $facOwl.owlCarousel({
      loop: true,
      margin: 18,
      autoplay: true,
      autoplayTimeout: 3800,
      autoplayHoverPause: true,
      dots: true,
      nav: false,
      responsive: {
        0: { items: 1 },
        576: { items: 2 },
        992: { items: 3 }
      }
    });

    $(".owl-prev-fac").off("click").on("click", function () {
      $facOwl.trigger("prev.owl.carousel");
    });
    $(".owl-next-fac").off("click").on("click", function () {
      $facOwl.trigger("next.owl.carousel");
    });
  }

  function renderCharts() {
    if (typeof Chart === "undefined") return;

    const studentCtx = document.getElementById("studentChart");
    if (studentCtx) {
      if (studentChartInst) studentChartInst.destroy();
      studentChartInst = new Chart(studentCtx, {
        type: "bar",
        data: {
          labels: C.students.map(s => s.cls[lang]),
          datasets: [
            {
              label: lang === "bn" ? "ছাত্র (Boys)" : "Boys",
              data: C.students.map(s => s.boys),
              backgroundColor: "#005B41",
              borderRadius: 6
            },
            {
              label: lang === "bn" ? "ছাত্রী (Girls)" : "Girls",
              data: C.students.map(s => s.girls),
              backgroundColor: "#C8922A",
              borderRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: "top" } },
          scales: {
            y: { beginAtZero: true, grid: { color: "#F1F5F9" } },
            x: { grid: { display: false } }
          }
        }
      });
    }

    const resultCtx = document.getElementById("resultChart");
    if (resultCtx) {
      if (resultChartInst) resultChartInst.destroy();
      const rev = [...C.boardResults].reverse();
      resultChartInst = new Chart(resultCtx, {
        type: "bar",
        data: {
          labels: rev.map(r => `${r.exam} ${r.year}`),
          datasets: [
            {
              label: lang === "bn" ? "পাশের হার (%)" : "Pass Rate (%)",
              data: rev.map(r => Number(((r.passed / r.appeared) * 100).toFixed(1))),
              backgroundColor: "#10B981",
              borderRadius: 6
            },
            {
              label: "GPA-5.00",
              data: rev.map(r => r.gpa5),
              backgroundColor: "#0F172A",
              borderRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: "top" } },
          scales: {
            y: { beginAtZero: true, grid: { color: "#F1F5F9" } },
            x: { grid: { display: false } }
          }
        }
      });
    }
  }

  function renderAll() {
    const T = I18N[lang];
    document.title = `${C.identity.name[lang]} | EIIN: ${C.identity.eiin}`;

    $("#heroBgPhoto").css("background-image", `url('${C.heroPhoto || "assets/images/campus-hero.jpg"}')`);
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

    $(".navbar-nav .nav-link").each(function () {
      $(this).text(T.nav[$(this).data("tab")]);
    });

    $("[data-t]").each(function () {
      const key = $(this).attr("data-t");
      if (T[key]) $(this).text(T[key]);
    });

    const tickerHtml = C.notices.map(n =>
      `<button type="button" class="ticker-item js-open-notice" data-id="${n.id}"><span class="text-success">●</span> [${n.date}] ${n.title[lang]}</button>`
    ).join("");
    $("#tickerTrack").html(tickerHtml + tickerHtml);

    const totalBoys = C.students.reduce((s, r) => s + r.boys, 0);
    const totalGirls = C.students.reduce((s, r) => s + r.girls, 0);
    const totalStudents = totalBoys + totalGirls;
    const latestRes = C.boardResults[0];
    const passPct = ((latestRes.passed / latestRes.appeared) * 100).toFixed(1) + "%";

    $("#heroMiniStats").html([
      { k: lang === "bn" ? "পাশের হার" : "Board Pass Rate", v: passPct },
      { k: lang === "bn" ? "মোট শিক্ষার্থী" : "Active Students", v: totalStudents }
    ].map(m => `
      <div class="col-6">
        <div class="p-2 rounded-3 bg-white bg-opacity-90 text-dark">
          <div class="small text-secondary">${m.k}</div>
          <div class="fs-5 fw-bold">${m.v}</div>
        </div>
      </div>
    `).join(""));

    $("#kpiGrid").html([
      { icon: "bi-mortarboard-fill", cls: "bg-success-subtle text-success", label: lang === "bn" ? "মোট শিক্ষার্থী" : "Total Students", val: totalStudents, sub: `${lang === "bn" ? "ছাত্র" : "Boys"}: ${totalBoys} · ${lang === "bn" ? "ছাত্রী" : "Girls"}: ${totalGirls}` },
      { icon: "bi-people-fill", cls: "bg-warning-subtle text-warning-emphasis", label: lang === "bn" ? "শিক্ষক ও কর্মচারী" : "Teachers & Staff", val: C.staff.length, sub: lang === "bn" ? "বিধি মোতাবেক নিয়োগকৃত" : "Approved & MPO Staff" },
      { icon: "bi-award-fill", cls: "bg-danger-subtle text-danger", label: `${latestRes.exam} ${latestRes.year}`, val: passPct, sub: `GPA-5.00: ${latestRes.gpa5}` },
      { icon: "bi-building-check", cls: "bg-info-subtle text-info-emphasis", label: "EIIN / EMIS", val: C.identity.eiin, sub: lang === "bn" ? "বোর্ড স্বীকৃত" : "Board Recognized" }
    ].map(k => `
      <div class="col-6 col-lg-3">
        <div class="card border-0 shadow-soft h-100 kpi-bento">
          <div class="card-body p-3 p-lg-4 d-flex justify-content-between align-items-start gap-2">
            <div>
              <div class="small text-secondary fw-medium">${k.label}</div>
              <div class="fs-3 fw-bold text-dark my-1">${k.val}</div>
              <div class="small text-muted">${k.sub}</div>
            </div>
            <div class="kpi-icon-box ${k.cls}"><i class="bi ${k.icon}"></i></div>
          </div>
        </div>
      </div>
    `).join(""));

    $("#leadershipCards").html([C.leadership.head, C.leadership.chair].map(person => `
      <div class="col-md-6" data-aos="fade-up">
        <div class="leader-card p-4 h-100 d-flex flex-column justify-content-between">
          <div>
            <div class="d-flex justify-content-between align-items-center mb-3">
              <span class="badge rounded-pill bg-success-subtle text-success-emphasis px-3 py-2">${person.title[lang]}</span>
              <i class="bi bi-quote fs-2 text-success opacity-25"></i>
            </div>
            <p class="text-secondary mb-4 lh-lg">"${person.message[lang]}"</p>
          </div>
          <div class="pt-3 border-top d-flex align-items-center gap-3">
            ${person.photo
              ? `<img src="${person.photo}" alt="${person.name[lang]}" class="leader-portrait" />`
              : `<div class="avatar-circle">${person.name[lang].charAt(0)}</div>`}
            <div>
              <div class="fw-bold text-dark">${person.name[lang]}</div>
              <div class="small text-success fw-semibold">${person.title[lang]}</div>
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
        <span class="text-secondary">${k}</span>
        <strong class="text-dark">${v}</strong>
      </div>
    `).join(""));

    $("#govtPortalsList").html(C.govtPortals.map(p =>
      `<a class="portal-link-item" href="${p.url}" target="_blank" rel="noopener noreferrer"><span>${p.label}</span><i class="bi bi-box-arrow-up-right text-success"></i></a>`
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
        <td class="fw-semibold text-dark">${a.doc}</td>
        <td><span class="badge bg-light text-dark border font-monospace">${a.memo}</span></td>
        <td class="text-secondary">${a.issue}</td>
        <td class="text-secondary">${a.valid}</td>
        <td><span class="badge rounded-pill bg-success-subtle text-success-emphasis px-3 py-1">${a.status}</span></td>
      </tr>
    `).join(""));

    $("#committeeTenure").text(C.committeeTenure[lang]);
    $("#committeeBody").html(C.committee.map((m, i) => `
      <tr>
        <td class="text-muted fw-semibold">0${i + 1}</td>
        <td>
          <div class="d-flex align-items-center gap-3">
            ${m.photo
              ? `<img src="${m.photo}" alt="${m.name}" class="table-avatar js-open-gallery" data-img="${m.photo}" data-caption="${m.name} — ${m.role[lang]}" />`
              : `<div class="avatar-circle">${m.name.charAt(0)}</div>`}
            <div>
              <div class="fw-bold text-dark">${m.name}</div>
              <div class="small text-muted">${lang === "bn" ? "বোর্ড অনুমোদিত সদস্য" : "Approved Board Member"}</div>
            </div>
          </div>
        </td>
        <td><span class="badge rounded-pill bg-success-subtle text-success-emphasis px-3 py-2 fw-semibold">${m.role[lang]}</span></td>
        <td><span class="badge rounded-pill bg-light text-secondary border px-3 py-1">${m.category[lang]}</span></td>
        <td class="text-end"><a href="tel:${m.phone}" class="call-pill"><i class="bi bi-telephone-fill text-success"></i>${m.phone}</a></td>
      </tr>
    `).join(""));

    $("#studentBody").html(C.students.map(r => `
      <tr>
        <td class="fw-semibold text-dark">${r.cls[lang]}</td>
        <td class="text-secondary">${r.shift}</td>
        <td class="text-end tabular-nums">${r.boys}</td>
        <td class="text-end tabular-nums">${r.girls}</td>
        <td class="text-end fw-bold text-dark tabular-nums">${r.boys + r.girls}</td>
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
        <td class="fw-bold text-dark">${r.year}</td>
        <td class="text-secondary">${r.exam}</td>
        <td class="text-end">${r.appeared}</td>
        <td class="text-end">${r.passed}</td>
        <td class="text-end"><span class="badge rounded-pill bg-warning-subtle text-warning-emphasis px-2">${r.gpa5}</span></td>
        <td class="text-end"><span class="badge rounded-pill bg-success-subtle text-success-emphasis fw-bold px-3">${((r.passed / r.appeared) * 100).toFixed(2)}%</span></td>
      </tr>
    `).join(""));

    $("#rtiCardBody").html(`
      <p class="mb-1"><strong>${C.rtiOfficer.name}</strong> — ${C.rtiOfficer.designation}</p>
      <p class="mb-1">Mobile: ${C.rtiOfficer.phone} · Email: ${C.rtiOfficer.email}</p>
      <p class="mb-0 text-secondary">Office: ${C.rtiOfficer.room}</p>
    `);

    $("#grsCardBody").html(`
      <p class="mb-1"><strong>${C.grsOfficer.name}</strong> — ${C.grsOfficer.designation}</p>
      <p class="mb-1">Mobile: ${C.grsOfficer.phone} · Email: ${C.grsOfficer.email}</p>
      <p class="mb-0 text-secondary">Office: ${C.grsOfficer.room}</p>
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
        <div class="p-2 rounded-3 bg-success-subtle text-success-emphasis small fw-semibold">
          <i class="bi bi-check-circle-fill me-1"></i>${item}
        </div>
      </div>
    `).join(""));

    $("#footerInstName").text(C.identity.name[lang]);
    $("#footerAddress").text(C.identity.address[lang]);
    $("#footerContact").html(`Phone: ${C.identity.phone}<br>Email: ${C.identity.email}<br>Web: ${C.identity.website}`);
    $("#footerMeta").text(`EIIN: ${C.identity.eiin} · Code: ${C.identity.institutionCode} · MPO: ${C.identity.mpoCode}`);
    $("#footerCopy").text(`© ${new Date().getFullYear()} ${C.identity.name.en}. All rights reserved.`);

    renderNotices();
    renderStaff();
    renderHomeShowcaseSections();
    renderRoutine();
    initHeroCarousel();
    initFacilitiesCarousel();
    renderCharts();
  }

  function renderHomeShowcaseSections() {
    // 1. Show Teachers (4 editorial portrait-top cards)
    const teachers = C.staff.filter(s => s.type === "teacher").slice(0, 4);
    $("#homeTeachersGrid").html(teachers.map(t => `
      <div class="col-sm-6 col-lg-3" data-aos="fade-up">
        <div class="teacher-showcase-card d-flex flex-column justify-content-between">
          <div>
            <div class="teacher-photo-frame js-open-gallery" data-img="${t.photo}" data-caption="${t.name} — ${t.role}">
              <img src="${t.photo}" alt="${t.name}" />
              <span class="teacher-subject-pill">${t.subject}</span>
            </div>
            <div class="p-3">
              <div class="fw-bold text-dark lh-sm">${t.name}</div>
              <div class="small text-success fw-semibold mt-1">${t.role}</div>
              <div class="small text-muted mt-1">${t.qual}</div>
            </div>
          </div>
          <div class="px-3 pb-3 pt-2 border-top d-flex align-items-center justify-content-between gap-2">
            <span class="badge bg-light text-secondary border font-monospace">${t.index}</span>
            <a href="tel:${t.phone}" class="call-pill"><i class="bi bi-telephone-fill text-success"></i>${t.phone}</a>
          </div>
        </div>
      </div>
    `).join(""));

    // 2. Show Staff (horizontal executive support cards)
    const supportStaff = C.staff.filter(s => s.type === "staff");
    $("#homeStaffGrid").html(supportStaff.map(s => `
      <div class="col-md-6 col-lg-4">
        <div class="staff-strip-card d-flex align-items-center gap-3">
          <img src="${s.photo}" alt="${s.name}" class="staff-strip-avatar js-open-gallery" data-img="${s.photo}" data-caption="${s.name} — ${s.role}" />
          <div class="min-w-0 flex-grow-1">
            <span class="badge rounded-pill bg-info-subtle text-info-emphasis mb-1">${s.subject}</span>
            <div class="fw-bold text-dark small text-truncate">${s.name}</div>
            <div class="small text-muted text-truncate">${s.role}</div>
            <div class="mt-2 d-flex align-items-center justify-content-between gap-2">
              <span class="small font-monospace text-secondary">${s.index}</span>
              <a href="tel:${s.phone}" class="call-pill"><i class="bi bi-telephone-fill text-success"></i>${s.phone}</a>
            </div>
          </div>
        </div>
      </div>
    `).join(""));

    // 3. Show Classes (interactive Bento cards)
    $("#homeClassesGrid").html(C.students.map((r, idx) => {
      const tot = r.boys + r.girls;
      const bPct = Math.round((r.boys / tot) * 100);
      const gPct = 100 - bPct;
      return `
        <div class="col-sm-6 col-lg-4" data-aos="fade-up">
          <div class="class-bento-card d-flex flex-column justify-content-between gap-3">
            <div>
              <div class="d-flex align-items-center justify-content-between gap-2 mb-2">
                <span class="class-num-badge">0${idx + 1}</span>
                <span class="badge rounded-pill bg-light text-secondary border">${r.shift}</span>
              </div>
              <h3 class="h6 fw-bold text-dark mb-1">${r.cls[lang]}</h3>
              <div class="d-flex align-items-baseline gap-2">
                <span class="fs-4 fw-bold text-dark tabular-nums">${tot}</span>
                <span class="small text-muted">${lang === "bn" ? "জন শিক্ষার্থী" : "Students Enrolled"}</span>
              </div>
            </div>
            <div>
              <div class="d-flex justify-content-between small text-muted mb-1">
                <span>${lang === "bn" ? "ছাত্র" : "Boys"}: <strong class="text-dark">${r.boys}</strong> (${bPct}%)</span>
                <span>${lang === "bn" ? "ছাত্রী" : "Girls"}: <strong class="text-dark">${r.girls}</strong> (${gPct}%)</span>
              </div>
              <div class="class-ratio-track mb-3">
                <div class="class-ratio-boys" style="width:${bPct}%"></div>
                <div class="class-ratio-girls" style="width:${gPct}%"></div>
              </div>
              <button type="button" class="btn btn-soft btn-sm w-100 rounded-pill fw-semibold js-open-class-routine" data-class-idx="${idx}">
                <i class="bi bi-calendar3 me-1"></i>${lang === "bn" ? "ক্লাস রুটিন দেখুন →" : "View Class Routine →"}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join(""));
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
        <div class="notice-item d-flex align-items-center justify-content-between gap-3">
          <div class="d-flex align-items-center gap-3 min-w-0">
            <div class="date-cal-box">
              <span class="fw-bold fs-6">${day}</span>
              <span style="font-size:10px;font-weight:700;">${mon}</span>
            </div>
            <div class="min-w-0">
              <div class="d-flex align-items-center gap-2 mb-1 small text-muted">
                <span class="badge rounded-pill bg-success-subtle text-success-emphasis text-uppercase">${n.category}</span>
                <span class="font-monospace">${n.memo}</span>
              </div>
              <a href="#" class="fw-bold text-dark text-decoration-none d-block text-truncate js-open-notice" data-id="${n.id}">${n.title[lang]}</a>
            </div>
          </div>
          <button type="button" class="btn btn-sm btn-light border rounded-pill px-3 flex-shrink-0 js-open-notice" data-id="${n.id}">
            ${lang === "bn" ? "বিস্তারিত" : "Read"}
          </button>
        </div>
      `;
    }).join("") : `<div class="p-4 text-center small text-secondary">No notices match your filter.</div>`);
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
            ${s.photo
              ? `<img src="${s.photo}" alt="${s.name}" class="staff-photo js-open-gallery" data-img="${s.photo}" data-caption="${s.name} — ${s.role}" />`
              : `<div class="avatar-circle">${s.name.charAt(0)}</div>`}
            <div class="min-w-0">
              <span class="badge rounded-pill ${s.type === "teacher" ? "bg-success-subtle text-success-emphasis" : "bg-info-subtle text-info-emphasis"} mb-1">${s.subject}</span>
              <div class="fw-bold text-dark lh-sm">${s.name}</div>
              <div class="small text-success fw-semibold mt-1">${s.role}</div>
              <div class="small text-muted">${s.qual}</div>
            </div>
          </div>
          <div class="pt-2 border-top d-flex align-items-center justify-content-between gap-2">
            <span class="badge bg-light text-secondary border font-monospace">${s.index}</span>
            <a href="tel:${s.phone}" class="call-pill"><i class="bi bi-telephone-fill text-success"></i>${s.phone}</a>
          </div>
        </div>
      </div>
    `).join("") : `<div class="col-12 text-center py-4 small text-muted">No matching teachers or staff found.</div>`);

    $("#staffTableBody").html(list.length ? list.map(s => `
      <tr>
        <td>
          <div class="d-flex align-items-center gap-3">
            ${s.photo
              ? `<img src="${s.photo}" alt="${s.name}" class="table-avatar js-open-gallery" data-img="${s.photo}" data-caption="${s.name} — ${s.role}" />`
              : `<div class="avatar-circle">${s.name.charAt(0)}</div>`}
            <div>
              <div class="fw-bold text-dark">${s.name}</div>
              <div class="small text-muted">${s.qual}</div>
            </div>
          </div>
        </td>
        <td class="fw-semibold text-success">${s.role}</td>
        <td><span class="badge rounded-pill ${s.type === "teacher" ? "bg-success-subtle text-success-emphasis" : "bg-info-subtle text-info-emphasis"} px-3">${s.subject}</span></td>
        <td><span class="badge bg-light text-dark border font-monospace">${s.index}</span></td>
        <td class="text-end"><a href="tel:${s.phone}" class="call-pill"><i class="bi bi-telephone-fill text-success"></i>${s.phone}</a></td>
      </tr>
    `).join("") : `<tr><td colspan="5" class="text-center py-4 text-muted">No matching teachers or staff found.</td></tr>`);
  }

  function renderRoutine() {
    const subs = C.routineSubjects;
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];
    const periods = ["1st (10:00)", "2nd (10:45)", "3rd (11:30)", "4th (12:15)", "5th (01:30)"];
    let html = `<thead><tr><th>Day / Period</th>${periods.map(p => `<th>${p}</th>`).join("")}</tr></thead><tbody>`;
    days.forEach((d, di) => {
      html += `<tr><td class="fw-bold text-dark">${d}</td>${periods.map((_, pi) => `<td><span class="badge bg-light text-dark border fw-medium px-2 py-1">${subs[(di + pi) % subs.length]}</span></td>`).join("")}</tr>`;
    });
    html += "</tbody>";
    $("#routineTable").html(html);
  }

  // Event Bindings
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

  $(document).on("click", ".btn-lang", function () {
    lang = $(this).data("lang");
    $(".btn-lang").removeClass("active");
    $(this).addClass("active");
    renderAll();
  });

  $(document).on("click", ".demo-preset-btn", function () {
    applyPreset($(this).data("preset"));
    renderAll();
  });

  $("#closeDemoDock").on("click", function () {
    $("#sellerDemoDock").addClass("d-none");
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

  $(document).on("click", ".notice-pill", function () {
    currentNoticeCat = $(this).data("cat");
    $(".notice-pill").removeClass("active");
    $(this).addClass("active");
    renderNotices();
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
      if (found >= 0) {
        showGallerySlide(found);
      } else {
        $("#galleryModalImg").attr("src", img);
        $("#galleryModalCaption").text(caption);
      }
    }
    galleryModal.show();
  });

  $("#galleryPrevBtn").on("click", function () { showGallerySlide(galleryIndex - 1); });
  $("#galleryNextBtn").on("click", function () { showGallerySlide(galleryIndex + 1); });

  $("#noticeSearch").on("input", renderNotices);
  $("#staffFilter").on("change", renderStaff);
  $("#staffSearch").on("input", renderStaff);
  $("#routineClassSelect").on("change", renderRoutine);

  $("#btnLookupResult").on("click", function () {
    const roll = $("#resultRoll").val().trim();
    const res = C.sampleResults[roll];
    const $box = $("#resultBox");
    if (!res) {
      $box.html(`<span class="text-danger fw-semibold">Roll "${roll}" not found. Try 101, 102, or 103.</span>`);
      return;
    }
    $box.html(`<strong class="text-success">${res.name}</strong> (Roll: ${roll})<br>Class: ${res.cls} · GPA: <strong>${res.gpa}</strong><br><span class="badge rounded-pill bg-success-subtle text-success-emphasis mt-1">${res.status}</span>`);
  });

  $("#admissionForm").on("submit", function (e) {
    e.preventDefault();
    const tracking = "ADM-" + Math.floor(100000 + Math.random() * 900000);
    $("#admSuccess")
      .text(`Application received! Tracking ID: ${tracking}. Bring Birth Registration copy for verification.`)
      .removeClass("d-none");
    this.reset();
  });

  $("#grsForm").on("submit", function (e) {
    e.preventDefault();
    const ticket = "GRS-" + Math.floor(10000 + Math.random() * 90000);
    $("#grsSuccess")
      .text(`Complaint logged under Ticket ${ticket}. Forwarded to Grievance Redress Officer.`)
      .removeClass("d-none");
    this.reset();
  });

  // Boot
  applyPreset(activePresetKey);
  $(".btn-lang").removeClass("active");
  $(`.btn-lang[data-lang="${lang}"]`).addClass("active");
  renderAll();
  switchTab(currentTab);
});
