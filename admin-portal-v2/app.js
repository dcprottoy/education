$(function () {
  const PRESETS = {
    madrasa: {
      name: "দারুল উলুম ইসলামিয়া আলিম মাদরাসা",
      badge: "এমপিওভুক্ত আলিম মাদরাসা",
      eiin: "105891",
      board: "বাংলাদেশ মাদরাসা শিক্ষা বোর্ড, ঢাকা",
      students: [
        { cls: "ইবতেদায়ী ১ম-৫ম", shift: "Morning", boys: 145, girls: 138 },
        { cls: "দাখিল ৬ষ্ঠ", shift: "Day", boys: 68, girls: 74 },
        { cls: "দাখিল ৭ম", shift: "Day", boys: 64, girls: 66 },
        { cls: "দাখিল ৮ম", shift: "Day", boys: 61, girls: 65 },
        { cls: "দাখিল ৯ম-১০ম", shift: "Day", boys: 98, girls: 104 },
        { cls: "আলিম ১ম-২য় বর্ষ", shift: "Day", boys: 76, girls: 68 }
      ],
      passRate: "98.2%",
      gpa5: 39
    },
    school: {
      name: "আদর্শ মডেল উচ্চ বিদ্যালয়",
      badge: "সরকারি ও এমপিওভুক্ত উচ্চ বিদ্যালয়",
      eiin: "108452",
      board: "মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, ঢাকা",
      students: [
        { cls: "৬ষ্ঠ শ্রেণি", shift: "Morning", boys: 128, girls: 134 },
        { cls: "৭ম শ্রেণি", shift: "Morning", boys: 120, girls: 126 },
        { cls: "৮ম শ্রেণি", shift: "Day", boys: 115, girls: 122 },
        { cls: "৯ম শ্রেণি", shift: "Day", boys: 112, girls: 118 },
        { cls: "১০ম (এসএসসি)", shift: "Day", boys: 105, girls: 110 }
      ],
      passRate: "98.1%",
      gpa5: 48
    },
    college: {
      name: "শহীদ স্মৃতি পাবলিক স্কুল এন্ড কলেজ",
      badge: "মডেল স্কুল এন্ড কলেজ",
      eiin: "108219",
      board: "ঢাকা শিক্ষা বোর্ড (স্কুল ও কলেজ)",
      students: [
        { cls: "৬ষ্ঠ-৮ম", shift: "Morning", boys: 260, girls: 275 },
        { cls: "৯ম-১০ম", shift: "Day", boys: 210, girls: 224 },
        { cls: "একাদশ (HSC)", shift: "Day", boys: 185, girls: 192 },
        { cls: "দ্বাদশ (HSC)", shift: "Day", boys: 178, girls: 188 }
      ],
      passRate: "98.8%",
      gpa5: 132
    }
  };

  let activePreset = "madrasa";
  let chartH = null;
  let chartD = null;

  const STATE = {
    heroQuote: "শিক্ষার্থীদের মেধা ও চরিত্র গঠনে অভিভাবক, শিক্ষক ও গভর্নিং বডির সমন্বিত প্রয়াস অব্যাহত রয়েছে।",
    chairQuote: "নিরাপদ ক্যাম্পাস, উপবৃত্তি স্বচ্ছতা ও আধুনিক বিজ্ঞানাগার উন্নয়নে পরিচালনা পর্ষদ সর্বদা সচেষ্ট।",
    notices: [
      { id: 1, cat: "admission", memo: "Memo: 2026/ADM/14", date: "2026-12-01", title: "২০২৭ শিক্ষাবর্ষে ডিজিটাল লটারি ও ভর্তি বিজ্ঞপ্তি", ticker: true },
      { id: 2, cat: "exam", memo: "Memo: 2026/EXM/42", date: "2026-11-28", title: "বার্ষিক পরীক্ষার ফলাফল ও মেধাতালিকা প্রকাশ", ticker: true },
      { id: 3, cat: "stipend", memo: "Memo: 2026/STP/09", date: "2026-11-22", title: "সমন্বিত উপবৃত্তি কর্মসূচি (HSP) তথ্য হালনাগাদ", ticker: false },
      { id: 4, cat: "general", memo: "Memo: 2026/GEN/88", date: "2026-11-16", title: "মহান বিজয় দিবস উদযাপন ও সরকারি ছুটির নোটিশ", ticker: true }
    ],
    results: [
      { roll: "101", name: "Tanvir Ahmed", cls: "Class 10 / Dakhil", gpa: "5.00 (A+)", status: "Passed - 1st Merit" },
      { roll: "102", name: "Nusrat Jahan", cls: "Class 10 / Dakhil", gpa: "4.89 (A)", status: "Passed - 4th Merit" },
      { roll: "103", name: "Mahmudul Hasan", cls: "Alim / Class 11", gpa: "4.75 (A)", status: "Passed" }
    ],
    committee: [
      { name: "Advocate Md. Nurul Amin", photo: "../assets/images/chairman.jpg", role: "Chairman / President", category: "Board Nominated", phone: "01819-000201" },
      { name: "Mawlana Md. Habibur Rahman", photo: "../assets/images/principal.jpg", role: "Member Secretary", category: "Ex-Officio", phone: "01711-000101" },
      { name: "Md. Kamrul Hasan", photo: "../assets/images/teacher-ict.svg", role: "Teacher Representative", category: "Faculty", phone: "01711-000103" },
      { name: "Mrs. Amena Khatun", photo: "../assets/images/vice-principal.jpg", role: "Reserved Female Guardian", category: "Guardian Rep", phone: "01911-000304" }
    ],
    staff: [
      { name: "Mawlana Md. Habibur Rahman", photo: "../assets/images/principal.jpg", role: "Principal / Head", dept: "Al-Quran & Hadith", index: "IND-104218", phone: "01711-000101" },
      { name: "Mst. Fatema Khatun", photo: "../assets/images/vice-principal.jpg", role: "Vice Principal / GRS", dept: "Bangla", index: "IND-109842", phone: "01711-000102" },
      { name: "Md. Kamrul Hasan", photo: "../assets/images/teacher-ict.svg", role: "Senior Teacher (ICT & RTI)", dept: "ICT", index: "IND-112340", phone: "01711-000103" },
      { name: "Sadia Afrin", photo: "../assets/images/female-teacher.jpg", role: "Assistant Teacher", dept: "English", index: "IND-119022", phone: "01711-000105" },
      { name: "Md. Rafiqul Islam", photo: "../assets/images/staff-admin.svg", role: "Office Assistant (EMIS)", dept: "Admin & EMIS", index: "NTR-204112", phone: "01711-000106" }
    ],
    facilities: [
      { title: "Digital Computer Lab", img: "../assets/images/digital-lab.jpg", status: "Operational · 25 PCs" },
      { title: "Science Laboratory", img: "../assets/images/science-lab.jpg", status: "Physics/Chem/Bio Active" },
      { title: "Institutional Library", img: "../assets/images/library.jpg", status: "4,500+ Volumes" },
      { title: "Safe & Green Campus", img: "../assets/images/campus-hero.jpg", status: "24/7 CCTV Monitored" }
    ],
    grsTickets: [
      { id: "GRS-1042", name: "Md. Tariqul Islam", phone: "01715-221100", msg: "Requesting Dakhil testimonial correction.", status: "Pending" },
      { id: "RTI-1038", name: "Farhana Yasmin", phone: "01812-554411", msg: "Requesting 2025 Board Result summary sheet.", status: "Resolved" }
    ]
  };

  function toast(msg) {
    $("#v2ToastMsg").text(msg);
    new bootstrap.Toast(document.getElementById("v2Toast")).show();
  }

  function switchView(id) {
    $(".v2-view").removeClass("active");
    $("#view-" + id).addClass("active");
    $(".v2-nav-btn").removeClass("active");
    $(`.v2-nav-btn[data-view="${id}"]`).addClass("active");
    $("#v2Sidebar").removeClass("open");
    $("#v2Backdrop").removeClass("show");
  }

  function renderCharts(p) {
    if (typeof Chart === "undefined") return;
    const totalB = p.students.reduce((s, r) => s + r.boys, 0);
    const totalG = p.students.reduce((s, r) => s + r.girls, 0);

    const hCtx = document.getElementById("v2HorizontalChart");
    if (hCtx) {
      if (chartH) chartH.destroy();
      chartH = new Chart(hCtx, {
        type: "bar",
        data: {
          labels: p.students.map(s => s.cls),
          datasets: [
            { label: "Boys", data: p.students.map(s => s.boys), backgroundColor: "#0B1526", borderRadius: 4 },
            { label: "Girls", data: p.students.map(s => s.girls), backgroundColor: "#0D9488", borderRadius: 4 }
          ]
        },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          scales: { x: { stacked: true, grid: { color: "#F1F5F9" } }, y: { stacked: true, grid: { display: false } } }
        }
      });
    }

    const dCtx = document.getElementById("v2DoughnutChart");
    if (dCtx) {
      if (chartD) chartD.destroy();
      chartD = new Chart(dCtx, {
        type: "doughnut",
        data: {
          labels: ["Boys", "Girls"],
          datasets: [{ data: [totalB, totalG], backgroundColor: ["#0B1526", "#0D9488"], borderWidth: 0 }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: "68%", plugins: { legend: { position: "bottom" } } }
      });
    }
  }

  function renderAll() {
    const p = PRESETS[activePreset];
    const totalStu = p.students.reduce((s, r) => s + r.boys + r.girls, 0);

    $("#v2ActiveInstLabel").text(`${p.name} · EIIN ${p.eiin}`);
    $("#v2KpiStudents").text(totalStu.toLocaleString());
    $("#v2KpiPassRate").text(p.passRate);
    $("#v2KpiGpa5").text(`GPA-5: ${p.gpa5}`);
    $("#v2KpiNotices").text(STATE.notices.length);
    $("#v2KpiStaff").text(STATE.staff.length);
    $("#v2GrsCountBadge").text(STATE.grsTickets.filter(t => t.status === "Pending").length);

    // CMS Hero Editor values
    $("#cmsInstName").val(p.name);
    $("#cmsBadge").val(p.badge);
    $("#cmsBoard").val(p.board);
    $("#cmsPrincipalQuote").val(STATE.heroQuote);
    $("#cmsChairQuote").val(STATE.chairQuote);

    // Notices
    $("#v2NoticesBody").html(STATE.notices.map(n => `
      <tr>
        <td class="font-monospace text-muted">${n.memo}</td>
        <td class="fw-bold">${n.title}</td>
        <td><span class="badge rounded-pill bg-teal-soft text-teal text-uppercase" style="background:#CCFBF1;color:#0F766E;">${n.cat}</span></td>
        <td>${n.date}</td>
        <td>
          <div class="form-check form-switch">
            <input class="form-check-input js-toggle-ticker" type="checkbox" data-id="${n.id}" ${n.ticker ? "checked" : ""} />
          </div>
        </td>
        <td class="text-end"><button type="button" class="btn btn-sm btn-outline-danger rounded-pill px-2 js-v2-del-notice" data-id="${n.id}"><i class="bi bi-trash"></i></button></td>
      </tr>
    `).join(""));

    // Results Publisher
    $("#v2ResultsBody").html(STATE.results.map(r => `
      <tr>
        <td class="font-monospace fw-bold">${r.roll}</td>
        <td class="fw-semibold">${r.name}</td>
        <td>${r.cls}</td>
        <td><span class="badge rounded-pill bg-warning-subtle text-warning-emphasis px-3">${r.gpa}</span></td>
        <td><span class="badge rounded-pill bg-success-subtle text-success">${r.status}</span></td>
      </tr>
    `).join(""));

    // Committee & Staff
    $("#v2CommitteeBody").html(STATE.committee.map((m, idx) => `
      <tr>
        <td class="text-muted fw-bold">0${idx + 1}</td>
        <td><div class="d-flex align-items-center gap-2"><img src="${m.photo}" alt="${m.name}" class="avatar-ed" /><span class="fw-bold">${m.name}</span></div></td>
        <td><span class="badge rounded-pill bg-light text-dark border">${m.role}</span></td>
        <td class="text-muted">${m.category}</td>
        <td class="text-end font-monospace">${m.phone}</td>
      </tr>
    `).join(""));

    $("#v2StaffBody").html(STATE.staff.map(s => `
      <tr>
        <td><div class="d-flex align-items-center gap-2"><img src="${s.photo}" alt="${s.name}" class="avatar-ed" /><div><div class="fw-bold">${s.name}</div><div class="small text-muted">${s.dept}</div></div></div></td>
        <td>${s.role}</td>
        <td class="font-monospace">${s.index}</td>
        <td class="text-end font-monospace">${s.phone}</td>
      </tr>
    `).join(""));

    // Facilities Lookbook
    $("#v2FacilitiesGrid").html(STATE.facilities.map(f => `
      <div class="col-sm-6 col-xl-3">
        <div class="v2-card h-100">
          <img src="${f.img}" alt="${f.title}" class="w-100 object-fit-cover" style="height:140px;" />
          <div class="p-3">
            <div class="fw-bold small">${f.title}</div>
            <div class="text-muted" style="font-size:11.5px;">${f.status}</div>
          </div>
        </div>
      </div>
    `).join(""));

    // GRS Tickets
    $("#v2GrsBody").html(STATE.grsTickets.map(t => `
      <tr>
        <td class="font-monospace fw-bold">${t.id}</td>
        <td><div class="fw-semibold">${t.name}</div><div class="small text-muted font-monospace">${t.phone}</div></td>
        <td>${t.msg}</td>
        <td><span class="badge rounded-pill ${t.status === "Resolved" ? "bg-success-subtle text-success" : "bg-warning-subtle text-warning-emphasis"}">${t.status}</span></td>
        <td class="text-end">
          ${t.status === "Pending" ? `<button type="button" class="btn btn-sm btn-royal-teal rounded-pill px-3 js-v2-resolve" data-id="${t.id}">Resolve</button>` : `<span class="small text-muted">Done</span>`}
        </td>
      </tr>
    `).join(""));

    renderCharts(p);
  }

  $(".v2-nav-btn").on("click", function () { switchView($(this).data("view")); });
  $("#v2MenuBtn, #v2CollapseInner").on("click", function () {
    if (window.innerWidth >= 992) {
      $("#v2AdminShell").toggleClass("sidebar-collapsed");
      const collapsed = $("#v2AdminShell").hasClass("sidebar-collapsed");
      $("#v2MenuBtn i").attr("class", collapsed ? "bi bi-layout-sidebar-inset fs-5" : "bi bi-layout-sidebar fs-5");
    } else {
      $("#v2Sidebar").toggleClass("open");
      $("#v2Backdrop").toggleClass("show");
    }
  });
  $("#v2Backdrop").on("click", () => { $("#v2Sidebar").removeClass("open"); $("#v2Backdrop").removeClass("show"); });

  $(".preset-btn").on("click", function () {
    activePreset = $(this).data("preset");
    $(".preset-btn").removeClass("active");
    $(this).addClass("active");
    renderAll();
    toast(`Switched preview dataset to ${activePreset.toUpperCase()}.`);
  });

  $("#v2CmsForm").on("submit", function (e) {
    e.preventDefault();
    PRESETS[activePreset].name = $("#cmsInstName").val();
    PRESETS[activePreset].badge = $("#cmsBadge").val();
    PRESETS[activePreset].board = $("#cmsBoard").val();
    STATE.heroQuote = $("#cmsPrincipalQuote").val();
    STATE.chairQuote = $("#cmsChairQuote").val();
    renderAll();
    toast("Editorial Hero & Leadership CMS updated.");
  });

  $("#v2QuickNoticeForm").on("submit", function (e) {
    e.preventDefault();
    STATE.notices.unshift({
      id: Date.now(),
      cat: $("#v2NCat").val(),
      memo: $("#v2NMemo").val() || "Memo: 2026/ED/01",
      date: "2026-12-02",
      title: $("#v2NTitle").val(),
      ticker: true
    });
    this.reset();
    renderAll();
    toast("Notice added & pushed to Hero Broadcast Wire.");
  });

  $(document).on("change", ".js-toggle-ticker", function () {
    const id = Number($(this).data("id"));
    const item = STATE.notices.find(n => n.id === id);
    if (item) item.ticker = this.checked;
    toast(`Broadcast wire ${this.checked ? "enabled" : "paused"} for ${item.memo}.`);
  });

  $(document).on("click", ".js-v2-del-notice", function () {
    const id = Number($(this).data("id"));
    STATE.notices = STATE.notices.filter(n => n.id !== id);
    renderAll();
    toast("Notice deleted.");
  });

  $("#v2AddResultForm").on("submit", function (e) {
    e.preventDefault();
    STATE.results.unshift({
      roll: $("#resRoll").val().trim(),
      name: $("#resName").val().trim(),
      cls: $("#resCls").val().trim(),
      gpa: $("#resGpa").val().trim(),
      status: "Passed"
    });
    this.reset();
    renderAll();
    toast("Digital marksheet published to Quick Result Lookup.");
  });

  $(document).on("click", ".js-v2-resolve", function () {
    const id = $(this).data("id");
    const t = STATE.grsTickets.find(x => x.id === id);
    if (t) t.status = "Resolved";
    renderAll();
    toast(`Ticket ${id} marked resolved.`);
  });

  renderAll();
});
