$(function () {
  const DATA = {
    heroSlides: [
      { id: 1, title: "কুরআন, নৈতিকতা ও আধুনিক বিজ্ঞান শিক্ষার সমন্বিত বিদ্যাপীঠ", img: "../assets/images/campus-hero.jpg", tag: "মূল একাডেমিক ভবন" },
      { id: 2, title: "প্রযুক্তি ও ব্যবহারিক বিজ্ঞানে দক্ষ আগামীর প্রজন্ম", img: "../assets/images/digital-lab.jpg", tag: "ডিজিটাল আইসিটি উইং" },
      { id: 3, title: "স্বচ্ছ ইএমআইএস ও শতভাগ ডিজিটাল ফলাফল সেবা", img: "../assets/images/library.jpg", tag: "একাডেমিক পাঠাগার" }
    ],
    wings: [
      { level: "ebt", name: "ইবতেদায়ী ১ম – ৩য় শ্রেণি", shift: "প্রভাতী", teacher: "সাদিয়া আফরিন", students: 165, cap: 180, status: "চলমান" },
      { level: "ebt", name: "ইবতেদায়ী ৪র্থ – ৫ম শ্রেণি", shift: "প্রভাতী", teacher: "মোসাম্মৎ শিরিন আক্তার", students: 118, cap: 125, status: "আসন আছে" },
      { level: "dakhil", name: "দাখিল ৬ষ্ঠ শ্রেণি", shift: "দিবা", teacher: "মোসাম্মৎ ফাতেমা খাতুন", students: 142, cap: 150, status: "চলমান" },
      { level: "dakhil", name: "দাখিল ৭ম – ৮ম শ্রেণি", shift: "দিবা", teacher: "মোঃ কামরুল হাসান", students: 256, cap: 280, status: "আসন আছে" },
      { level: "dakhil", name: "দাখিল ৯ম – ১০ম (সাধারণ ও বিজ্ঞান)", shift: "দিবা", teacher: "মাওলানা হাবিবুর রহমান", students: 202, cap: 210, status: "চলমান" },
      { level: "alim", name: "আলিম ১ম – ২য় বর্ষ", shift: "দিবা", teacher: "মাওলানা হাবিবুর রহমান", students: 144, cap: 160, status: "আসন আছে" }
    ],
    notices: [
      { id: 1, cat: "ভর্তি", date: "০১ ডিসেম্বর, ২০২৬", memo: "2026/ADM/14", title: "২০২৭ শিক্ষাবর্ষে ডিজিটাল লটারি ও ভর্তি বিজ্ঞপ্তি" },
      { id: 2, cat: "পরীক্ষা", date: "২৮ নভেম্বর, ২০২৬", memo: "2026/EXM/42", title: "বার্ষিক পরীক্ষার ফলাফল ও মেধাতালিকা প্রকাশ সংক্রান্ত বিজ্ঞপ্তি" },
      { id: 3, cat: "উপবৃত্তি", date: "২২ নভেম্বর, ২০২৬", memo: "2026/STP/09", title: "সমন্বিত উপবৃত্তি কর্মসূচি (HSP) তথ্য হালনাগাদ" },
      { id: 4, cat: "অনুষ্ঠান", date: "১৬ নভেম্বর, ২০২৬", memo: "2026/GEN/88", title: "মহান বিজয় দিবস উদযাপন, কিরাত ও দোয়া মাহফিল" }
    ],
    events: [
      { day: "১০", mon: "ডিসেম্বর", title: "ভর্তি ফরম বিতরণ শুরু", place: "একাডেমিক ও অনলাইন ডেস্ক" },
      { day: "১৫", mon: "ডিসেম্বর", title: "বার্ষিক পরীক্ষার ফলাফল প্রকাশ", place: "মূল অডিটোরিয়াম" },
      { day: "১৬", mon: "ডিসেম্বর", title: "বিজয় দিবস ও কিরাত মাহফিল", place: "ক্যাম্পাস প্রাঙ্গণ" }
    ],
    results: [
      { roll: "101", name: "তানভীর আহমেদ", cls: "দাখিল ১০ম (বিজ্ঞান)", gpa: "5.00 (A+)", status: "উত্তীর্ণ · ১ম স্থান" },
      { roll: "102", name: "নুসরাত জাহান", cls: "দাখিল ১০ম (সাধারণ)", gpa: "4.89 (A)", status: "উত্তীর্ণ · ৪র্থ স্থান" },
      { roll: "103", name: "মাহমুদুল হাসান", cls: "আলিম ১ম বর্ষ", gpa: "4.75 (A)", status: "উত্তীর্ণ · মেধা তালিকা" }
    ],
    admissions: [
      { tracking: "Noor-719204", student: "মোঃ আব্দুল্লাহ", cls: "দাখিল ৬ষ্ঠ শ্রেণি", guardian: "মোঃ ইসমাইল", phone: "01715-889900", status: "অপেক্ষমান" },
      { tracking: "Noor-719211", student: "আয়েশা সিদ্দিকা", cls: "ইবতেদায়ী ১ম – ৫ম", guardian: "নূর মোহাম্মদ", phone: "01811-445566", status: "অনুমোদিত" },
      { tracking: "Noor-719218", student: "সাকিব আল হাসান", cls: "আলিম ১ম বর্ষ", guardian: "রফিকুল ইসলাম", phone: "01912-334455", status: "অপেক্ষমান" }
    ],
    testimonials: [
      { id: 1, author: "তারিকুল ইসলাম", meta: "আলিম ব্যাচ ২০২২ (জিপিএ-৫.০০)", photo: "../assets/images/principal.jpg", text: "নূরুল উলূম একাডেমি আমার জীবন গড়ে দিয়েছে। কুরআন ও আরবির পাশাপাশি বিজ্ঞান ও কম্পিউটার ল্যাবের শিক্ষা আমাকে ঢাকা বিশ্ববিদ্যালয়ে ভর্তিতে সহায়তা করেছে।", featured: true },
      { id: 2, author: "হোসনে আরা বেগম", meta: "অভিভাবক প্রতিনিধি, দাখিল ৯ম শ্রেণি", photo: "../assets/images/female-teacher.jpg", text: "অভিভাবক হিসেবে আমি প্রতিষ্ঠানের শৃঙ্খলা, সিসিটিভি নিরাপত্তা এবং ডিজিটাল নোটিশ ও উপবৃত্তি স্বচ্ছতায় অত্যন্ত সন্তুষ্ট।", featured: true }
    ]
  };

  let wingFilter = "all";
  let chartWing = null;
  let chartCap = null;

  function showToast(msg) {
    $("#v3ToastMsg").text(msg);
    new bootstrap.Toast(document.getElementById("v3Toast")).show();
  }

  function switchView(id) {
    $(".v3-view").removeClass("active");
    $("#v3-view-" + id).addClass("active");
    $(".v3-nav-btn").removeClass("active");
    $(`.v3-nav-btn[data-view="${id}"]`).addClass("active");
    $("#v3Sidebar").removeClass("open");
    $("#v3Backdrop").removeClass("show");
  }

  function renderCharts() {
    if (typeof Chart === "undefined") return;

    const ebtSum = DATA.wings.filter(w => w.level === "ebt").reduce((s, w) => s + w.students, 0);
    const dakSum = DATA.wings.filter(w => w.level === "dakhil").reduce((s, w) => s + w.students, 0);
    const almSum = DATA.wings.filter(w => w.level === "alim").reduce((s, w) => s + w.students, 0);

    const wCtx = document.getElementById("v3WingChart");
    if (wCtx) {
      if (chartWing) chartWing.destroy();
      chartWing = new Chart(wCtx, {
        type: "bar",
        data: {
          labels: DATA.wings.map(w => w.name),
          datasets: [
            { label: "ভর্তিকৃত শিক্ষার্থী", data: DATA.wings.map(w => w.students), backgroundColor: "#0F766E", borderRadius: 6 },
            { label: "মোট আসন", data: DATA.wings.map(w => w.cap), backgroundColor: "#E2DDD0", borderRadius: 6 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { x: { grid: { display: false } }, y: { grid: { color: "#F1EFE8" } } }
        }
      });
    }

    const cCtx = document.getElementById("v3WingDoughnut");
    if (cCtx) {
      if (chartCap) chartCap.destroy();
      chartCap = new Chart(cCtx, {
        type: "doughnut",
        data: {
          labels: ["ইবতেদায়ী", "দাখিল", "আলিম"],
          datasets: [{ data: [ebtSum, dakSum, almSum], backgroundColor: ["#0D9488", "#F59E0B", "#071A17"], borderWidth: 0 }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: "66%", plugins: { legend: { position: "bottom" } } }
      });
    }
  }

  function renderAll() {
    const totalStudents = DATA.wings.reduce((s, w) => s + w.students, 0);
    const pendingAdm = DATA.admissions.filter(a => a.status === "অপেক্ষমান").length;

    $("#v3KpiStudents").text(totalStudents.toLocaleString("en-US") + "+");
    $("#v3KpiNotices").text(DATA.notices.length);
    $("#v3KpiPendingAdm").text(pendingAdm);
    $("#v3KpiResults").text(DATA.results.length);
    $("#v3AdmBadge").text(pendingAdm);

    // Hero Slides Preview
    $("#v3HeroSlidesGrid").html(DATA.heroSlides.map((s, i) => `
      <div class="col-md-4">
        <div class="v3-card h-100">
          <img src="${s.img}" alt="${s.tag}" class="w-100 object-fit-cover" style="height:130px;" />
          <div class="p-3">
            <span class="badge rounded-pill bg-warning-subtle text-warning-emphasis mb-1">Slide 0${i + 1} · ${s.tag}</span>
            <div class="small fw-bold">${s.title}</div>
          </div>
        </div>
      </div>
    `).join(""));

    // Notices
    $("#v3NoticesBody").html(DATA.notices.map(n => `
      <tr>
        <td class="font-monospace text-muted">${n.memo}</td>
        <td class="fw-bold">${n.title}</td>
        <td><span class="badge rounded-pill bg-success-subtle text-success">${n.cat}</span></td>
        <td>${n.date}</td>
        <td class="text-end"><button type="button" class="btn btn-sm btn-outline-danger rounded-pill px-2 js-v3-del-notice" data-id="${n.id}"><i class="bi bi-trash"></i></button></td>
      </tr>
    `).join(""));

    // Events
    $("#v3EventsList").html(DATA.events.map(ev => `
      <div class="d-flex align-items-center gap-3 p-2 rounded-3 border bg-white mb-2">
        <div class="text-center px-2 py-1 rounded-3" style="background:#CCFBF1;color:#0F766E;min-width:54px;">
          <div class="fw-bold fs-6 lh-1">${ev.day}</div>
          <small style="font-size:10px;">${ev.mon}</small>
        </div>
        <div>
          <div class="fw-bold small">${ev.title}</div>
          <div class="text-muted" style="font-size:11.5px;">${ev.place}</div>
        </div>
      </div>
    `).join(""));

    // Wings / Classes
    const filteredWings = DATA.wings.filter(w => wingFilter === "all" || w.level === wingFilter);
    $("#v3WingsBody").html(filteredWings.map(w => {
      const pct = Math.round((w.students / w.cap) * 100);
      return `
        <tr>
          <td class="fw-bold">${w.name}</td>
          <td>${w.shift}</td>
          <td>${w.teacher}</td>
          <td class="fw-bold">${w.students} / ${w.cap}</td>
          <td style="width:140px;">
            <div class="progress" style="height:7px;"><div class="progress-bar bg-success" style="width:${pct}%"></div></div>
          </td>
          <td><span class="badge rounded-pill ${w.status === "চলমান" ? "bg-success-subtle text-success" : "bg-warning-subtle text-warning-emphasis"}">${w.status}</span></td>
        </tr>
      `;
    }).join(""));

    // Results
    $("#v3ResultsBody").html(DATA.results.map(r => `
      <tr>
        <td class="font-monospace fw-bold">${r.roll}</td>
        <td class="fw-bold">${r.name}</td>
        <td>${r.cls}</td>
        <td><span class="badge rounded-pill bg-warning text-dark">${r.gpa}</span></td>
        <td><span class="badge rounded-pill bg-success-subtle text-success">${r.status}</span></td>
      </tr>
    `).join(""));

    // Admissions
    $("#v3AdmBody").html(DATA.admissions.map(a => `
      <tr>
        <td class="font-monospace fw-bold">${a.tracking}</td>
        <td class="fw-bold">${a.student}</td>
        <td>${a.cls}</td>
        <td>${a.guardian} <span class="text-muted small">(${a.phone})</span></td>
        <td><span class="badge rounded-pill ${a.status === "অনুমোদিত" ? "bg-success-subtle text-success" : "bg-warning-subtle text-warning-emphasis"}">${a.status}</span></td>
        <td class="text-end">
          ${a.status === "অপেক্ষমান" ? `<button type="button" class="btn btn-sm btn-v3-emerald rounded-pill px-3 js-v3-approve-adm" data-id="${a.tracking}">অনুমোদন দিন</button>` : `<span class="small text-muted">সম্পন্ন</span>`}
        </td>
      </tr>
    `).join(""));

    // Testimonials
    $("#v3TestimonialsGrid").html(DATA.testimonials.map(t => `
      <div class="col-md-6">
        <div class="v3-card p-4 h-100 d-flex flex-column justify-content-between">
          <p class="small text-muted fst-italic mb-3">"${t.text}"</p>
          <div class="d-flex align-items-center justify-content-between pt-3 border-top">
            <div class="d-flex align-items-center gap-2">
              <img src="${t.photo}" alt="${t.author}" class="avatar-v3" />
              <div><div class="fw-bold small">${t.author}</div><div class="text-muted" style="font-size:11px;">${t.meta}</div></div>
            </div>
            <span class="badge rounded-pill ${t.featured ? "bg-success-subtle text-success" : "bg-light text-muted"}">${t.featured ? "প্রদর্শিত" : "গোপন"}</span>
          </div>
        </div>
      </div>
    `).join(""));

    renderCharts();
  }

  $(".v3-nav-btn").on("click", function () { switchView($(this).data("view")); });
  $("#v3MenuBtn, #v3CollapseInner").on("click", function () {
    if (window.innerWidth >= 992) {
      $("#v3AdminShell").toggleClass("sidebar-collapsed");
      const collapsed = $("#v3AdminShell").hasClass("sidebar-collapsed");
      $("#v3MenuBtn i").attr("class", collapsed ? "bi bi-layout-sidebar-inset fs-5" : "bi bi-layout-sidebar fs-5");
    } else {
      $("#v3Sidebar").toggleClass("open");
      $("#v3Backdrop").toggleClass("show");
    }
  });
  $("#v3Backdrop").on("click", () => { $("#v3Sidebar").removeClass("open"); $("#v3Backdrop").removeClass("show"); });

  $(document).on("click", ".js-wing-filter", function () {
    $(".js-wing-filter").removeClass("active btn-dark").addClass("btn-outline-dark");
    $(this).removeClass("btn-outline-dark").addClass("active btn-dark");
    wingFilter = $(this).data("wing");
    renderAll();
  });

  $("#v3AddNoticeForm").on("submit", function (e) {
    e.preventDefault();
    DATA.notices.unshift({
      id: Date.now(),
      cat: $("#v3NCat").val(),
      date: "০২ ডিসেম্বর, ২০২৬",
      memo: $("#v3NMemo").val() || "2026/NEW/09",
      title: $("#v3NTitle").val()
    });
    this.reset();
    renderAll();
    showToast("নতুন নোটিশ সফলভাবে প্রকাশ করা হয়েছে।");
  });

  $(document).on("click", ".js-v3-del-notice", function () {
    const id = Number($(this).data("id"));
    DATA.notices = DATA.notices.filter(n => n.id !== id);
    renderAll();
    showToast("নোটিশ মুছে ফেলা হয়েছে।");
  });

  $("#v3PublishRollForm").on("submit", function (e) {
    e.preventDefault();
    DATA.results.unshift({
      roll: $("#v3NewRoll").val().trim(),
      name: $("#v3NewName").val().trim(),
      cls: $("#v3NewCls").val().trim(),
      gpa: $("#v3NewGpa").val().trim(),
      status: "উত্তীর্ণ"
    });
    this.reset();
    renderAll();
    showToast("ফলাফল টার্মিনালে যুক্ত হয়েছে।");
  });

  $(document).on("click", ".js-v3-approve-adm", function () {
    const id = $(this).data("id");
    const item = DATA.admissions.find(a => a.tracking === id);
    if (item) item.status = "অনুমোদিত";
    renderAll();
    showToast(`আবেদন ${id} অনুমোদিত হয়েছে।`);
  });

  $("#v3SpeechSaveForm").on("submit", function (e) {
    e.preventDefault();
    showToast("নেতৃত্বের বাণী ও হিরো শিরোনাম সংরক্ষিত হয়েছে।");
  });

  renderAll();
});
