$(function () {
  const STATE = {
    identity: {
      name: "দারুল উলুম ইসলামিয়া আলিম মাদরাসা",
      eiin: "105891",
      code: "18204",
      mpo: "1904112203",
      board: "বাংলাদেশ মাদরাসা শিক্ষা বোর্ড, ঢাকা",
      phone: "+880 1711-000101",
      email: "info@institution.edu.bd"
    },
    notices: [
      { id: 1, category: "admission", date: "2026-12-01", memo: "Memo: 2026/ADM/14", title: "২০২৭ শিক্ষাবর্ষে ডিজিটাল লটারি ও ভর্তি বিজ্ঞপ্তি", status: "Published" },
      { id: 2, category: "exam", date: "2026-11-28", memo: "Memo: 2026/EXM/42", title: "বার্ষিক পরীক্ষার ফলাফল ও মেধাতালিকা প্রকাশ", status: "Published" },
      { id: 3, category: "stipend", date: "2026-11-22", memo: "Memo: 2026/STP/09", title: "সমন্বিত উপবৃত্তি কর্মসূচি (HSP) তথ্য হালনাগাদ", status: "Active" },
      { id: 4, category: "general", date: "2026-11-16", memo: "Memo: 2026/GEN/88", title: "মহান বিজয় দিবস উদযাপন ও সরকারি ছুটির নোটিশ", status: "Scheduled" }
    ],
    classes: [
      { cls: "ইবতেদায়ী ১ম-৫ম", shift: "Morning (A)", boys: 145, girls: 138, cap: 300 },
      { cls: "দাখিল ৬ষ্ঠ", shift: "Day (A, B)", boys: 68, girls: 74, cap: 150 },
      { cls: "দাখিল ৭ম", shift: "Day (A, B)", boys: 64, girls: 66, cap: 140 },
      { cls: "দাখিল ৮ম", shift: "Day (A, B)", boys: 61, girls: 65, cap: 140 },
      { cls: "দাখিল ৯ম-১০ম", shift: "Day (Gen & Sci)", boys: 98, girls: 104, cap: 210 },
      { cls: "আলিম ১ম-২য় বর্ষ", shift: "Day", boys: 76, girls: 68, cap: 160 }
    ],
    staff: [
      { name: "মাওলানা মোঃ হাবিবুর রহমান", photo: "../assets/images/principal.jpg", role: "অধ্যক্ষ", dept: "আল-কুরআন ও হাদিস", index: "IND-104218", phone: "01711-000101", mpo: true },
      { name: "মোসাম্মৎ ফাতেমা খাতুন", photo: "../assets/images/vice-principal.jpg", role: "উপাধ্যক্ষ / GRS", dept: "বাংলা", index: "IND-109842", phone: "01711-000102", mpo: true },
      { name: "মোঃ কামরুল হাসান", photo: "../assets/images/teacher-ict.svg", role: "জ্যেষ্ঠ শিক্ষক (ICT & RTI)", dept: "আইসিটি", index: "IND-112340", phone: "01711-000103", mpo: true },
      { name: "সাদিয়া আফরিন", photo: "../assets/images/female-teacher.jpg", role: "সহকারী শিক্ষক", dept: "ইংরেজি", index: "IND-119022", phone: "01711-000105", mpo: true },
      { name: "মোঃ রফিকুল ইসলাম", photo: "../assets/images/staff-admin.svg", role: "অফিস সহকারী (EMIS)", dept: "প্রশাসন", index: "NTR-204112", phone: "01711-000106", mpo: false }
    ],
    admissions: [
      { id: "ADM-841022", student: "আহমদ উল্লাহ", cls: "দাখিল ৬ষ্ঠ", guardian: "মোঃ সেলিম মিয়া", phone: "01712-448811", status: "Pending" },
      { id: "ADM-841029", student: "তাসনিম তাবাসসুম", cls: "দাখিল ৯ম (বিজ্ঞান)", guardian: "হাজেরা বেগম", phone: "01819-772201", status: "Approved" },
      { id: "ADM-841034", student: "রাফিউজ্জামান", cls: "আলিম ১ম বর্ষ", guardian: "আব্দুল কাদের", phone: "01911-339912", status: "Pending" }
    ],
    tickets: [
      { id: "GRS-40912", sender: "জামাল উদ্দিন", type: "উপবৃত্তি", detail: "বিকাশ নম্বর আপডেট নিশ্চিতকরণ", status: "Open" },
      { id: "RTI-40899", sender: "সাবিনা ইয়াসমিন", type: "RTI তথ্য", detail: "বার্ষিক বাজেট ও এমপিও কপি", status: "Resolved" }
    ],
    compliance: [
      "1. Institutional Profile & EIIN Display",
      "2. Govt. Approval & Board Recognition",
      "3. Class & Gender Student Statistics",
      "4. Branch & Shift Breakdown",
      "5. Class Routine, Syllabus & Holidays",
      "6. Notice Board, Exam & Results",
      "7. Teachers & Staff Directory",
      "8. Managing Committee / Governing Body",
      "9. MPO / Nationalization Details",
      "10. Information Service Center (RTI)",
      "11. Grievance Redress Officer (GRS)"
    ]
  };

  const noticeModal = new bootstrap.Modal(document.getElementById("addNoticeModal"));
  let chartBar = null;
  let chartPie = null;

  function showToast(msg) {
    $("#v1ToastMsg").text(msg);
    new bootstrap.Toast(document.getElementById("v1Toast")).show();
  }

  function switchView(viewId) {
    $(".admin-view").removeClass("active");
    $("#view-" + viewId).addClass("active");
    $(".admin-nav-btn").removeClass("active");
    $(`.admin-nav-btn[data-view="${viewId}"]`).addClass("active");
    $("#adminSidebar").removeClass("open");
    $("#sidebarBackdrop").removeClass("show");
  }

  function renderCharts() {
    if (typeof Chart === "undefined") return;
    const totalBoys = STATE.classes.reduce((s, c) => s + c.boys, 0);
    const totalGirls = STATE.classes.reduce((s, c) => s + c.girls, 0);

    const bCtx = document.getElementById("v1EnrollmentChart");
    if (bCtx) {
      if (chartBar) chartBar.destroy();
      chartBar = new Chart(bCtx, {
        type: "bar",
        data: {
          labels: STATE.classes.map(c => c.cls),
          datasets: [
            { label: "ছাত্র (Boys)", data: STATE.classes.map(c => c.boys), backgroundColor: "#005B41", borderRadius: 6 },
            { label: "ছাত্রী (Girls)", data: STATE.classes.map(c => c.girls), backgroundColor: "#10B981", borderRadius: 6 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { x: { grid: { display: false } }, y: { grid: { color: "#F1F5F9" } } }
        }
      });
    }

    const pCtx = document.getElementById("v1GenderChart");
    if (pCtx) {
      if (chartPie) chartPie.destroy();
      chartPie = new Chart(pCtx, {
        type: "doughnut",
        data: {
          labels: ["ছাত্র (Boys)", "ছাত্রী (Girls)"],
          datasets: [{ data: [totalBoys, totalGirls], backgroundColor: ["#005B41", "#C8922A"], borderWidth: 0 }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: "68%", plugins: { legend: { position: "bottom" } } }
      });
    }
  }

  function renderAll() {
    const totalStu = STATE.classes.reduce((s, c) => s + c.boys + c.girls, 0);
    const pendingAdm = STATE.admissions.filter(a => a.status === "Pending").length;
    const openTickets = STATE.tickets.filter(t => t.status === "Open").length;

    $("#kpiTotalStudents").text(totalStu.toLocaleString());
    $("#kpiTotalNotices").text(STATE.notices.length);
    $("#kpiPendingAdm").text(pendingAdm);
    $("#kpiStaffCount").text(STATE.staff.length);
    $("#badgePendingAdm").text(pendingAdm);
    $("#badgeOpenTickets").text(openTickets);

    // Overview Recent Notices
    $("#v1RecentNotices").html(STATE.notices.slice(0, 4).map(n => `
      <tr>
        <td><span class="badge rounded-pill bg-success-subtle text-success text-uppercase">${n.category}</span></td>
        <td class="fw-semibold">${n.title}</td>
        <td class="font-monospace small text-muted">${n.memo}</td>
        <td class="text-muted">${n.date}</td>
      </tr>
    `).join(""));

    // Full Notice Table
    const q = ($("#v1GlobalSearch").val() || "").toLowerCase().trim();
    const filteredNotices = STATE.notices.filter(n => !q || n.title.toLowerCase().includes(q) || n.memo.toLowerCase().includes(q));
    $("#v1NoticeTableBody").html(filteredNotices.map(n => `
      <tr>
        <td class="font-monospace text-muted">${n.memo}</td>
        <td class="fw-bold">${n.title}</td>
        <td><span class="badge rounded-pill bg-light text-dark border text-uppercase">${n.category}</span></td>
        <td>${n.date}</td>
        <td><span class="badge rounded-pill bg-success-subtle text-success">${n.status}</span></td>
        <td class="text-end">
          <button type="button" class="btn btn-sm btn-outline-danger rounded-pill px-2 js-del-notice" data-id="${n.id}"><i class="bi bi-trash"></i></button>
        </td>
      </tr>
    `).join(""));

    // Classes Table
    $("#v1ClassesBody").html(STATE.classes.map((c, idx) => {
      const tot = c.boys + c.girls;
      const pct = Math.min(100, Math.round((tot / c.cap) * 100));
      return `
        <tr>
          <td class="fw-bold">${c.cls}</td>
          <td class="text-muted">${c.shift}</td>
          <td class="text-end">${c.boys}</td>
          <td class="text-end">${c.girls}</td>
          <td class="text-end fw-bold">${tot} / ${c.cap}</td>
          <td style="width:160px;">
            <div class="progress" style="height:7px;">
              <div class="progress-bar bg-success" style="width:${pct}%"></div>
            </div>
          </td>
        </tr>
      `;
    }).join(""));

    // Staff Table
    const filteredStaff = STATE.staff.filter(s => !q || s.name.toLowerCase().includes(q) || s.dept.toLowerCase().includes(q));
    $("#v1StaffBody").html(filteredStaff.map(s => `
      <tr>
        <td>
          <div class="d-flex align-items-center gap-2">
            <img src="${s.photo}" alt="${s.name}" class="avatar-sm" />
            <div><div class="fw-bold">${s.name}</div><div class="small text-muted">${s.dept}</div></div>
          </div>
        </td>
        <td>${s.role}</td>
        <td class="font-monospace">${s.index}</td>
        <td><span class="badge rounded-pill ${s.mpo ? "bg-success-subtle text-success" : "bg-light text-muted border"}">${s.mpo ? "MPO Listed" : "Institutional"}</span></td>
        <td class="text-end font-monospace">${s.phone}</td>
      </tr>
    `).join(""));

    // Admissions Table
    $("#v1AdmissionsBody").html(STATE.admissions.map(a => `
      <tr>
        <td class="font-monospace fw-semibold">${a.id}</td>
        <td class="fw-bold">${a.student}</td>
        <td>${a.cls}</td>
        <td>${a.guardian} <span class="text-muted small">(${a.phone})</span></td>
        <td><span class="badge rounded-pill ${a.status === "Approved" ? "bg-success-subtle text-success" : "bg-warning-subtle text-warning-emphasis"}">${a.status}</span></td>
        <td class="text-end">
          ${a.status === "Pending" ? `<button type="button" class="btn btn-sm btn-bd rounded-pill px-3 js-approve-adm" data-id="${a.id}">Approve</button>` : `<span class="text-muted small">Verified</span>`}
        </td>
      </tr>
    `).join(""));

    // GRS / RTI Tickets
    $("#v1TicketsBody").html(STATE.tickets.map(t => `
      <tr>
        <td class="font-monospace fw-bold">${t.id}</td>
        <td>${t.sender}</td>
        <td><span class="badge rounded-pill bg-light text-dark border">${t.type}</span></td>
        <td>${t.detail}</td>
        <td><span class="badge rounded-pill ${t.status === "Resolved" ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"}">${t.status}</span></td>
        <td class="text-end">
          ${t.status === "Open" ? `<button type="button" class="btn btn-sm btn-outline-success rounded-pill px-3 js-resolve-ticket" data-id="${t.id}">Mark Resolved</button>` : `<span class="text-muted small">Closed</span>`}
        </td>
      </tr>
    `).join(""));

    // DSHE 11/11 Compliance
    $("#v1ComplianceList").html(STATE.compliance.map(item => `
      <div class="col-md-6">
        <div class="compliance-item">
          <span class="small fw-semibold">${item}</span>
          <span class="badge rounded-pill bg-success-subtle text-success"><i class="bi bi-check-circle-fill me-1"></i>Active</span>
        </div>
      </div>
    `).join(""));

    // Settings Form Bindings
    $("#setInstName").val(STATE.identity.name);
    $("#setEiin").val(STATE.identity.eiin);
    $("#setCode").val(STATE.identity.code);
    $("#setMpo").val(STATE.identity.mpo);
    $("#setPhone").val(STATE.identity.phone);
    $("#setEmail").val(STATE.identity.email);

    renderCharts();
  }

  // Events
  $(".admin-nav-btn, .js-switch-view").on("click", function () {
    switchView($(this).data("view"));
  });

  $("#btnToggleSidebar, #btnCollapseSidebarInner").on("click", function () {
    if (window.innerWidth >= 992) {
      $("#v1AdminShell").toggleClass("sidebar-collapsed");
      const collapsed = $("#v1AdminShell").hasClass("sidebar-collapsed");
      $("#btnToggleSidebar i").attr("class", collapsed ? "bi bi-layout-sidebar-inset fs-5" : "bi bi-layout-sidebar fs-5");
    } else {
      $("#adminSidebar").toggleClass("open");
      $("#sidebarBackdrop").toggleClass("show");
    }
  });

  $("#sidebarBackdrop").on("click", function () {
    $("#adminSidebar").removeClass("open");
    $("#sidebarBackdrop").removeClass("show");
  });

  $("#v1GlobalSearch").on("input", renderAll);

  $("#newNoticeForm").on("submit", function (e) {
    e.preventDefault();
    STATE.notices.unshift({
      id: Date.now(),
      category: $("#nCat").val(),
      date: $("#nDate").val() || "2026-12-02",
      memo: $("#nMemo").val() || "Memo: 2026/NEW/01",
      title: $("#nTitle").val(),
      status: "Published"
    });
    noticeModal.hide();
    this.reset();
    renderAll();
    showToast("New official notice published to portal.");
  });

  $(document).on("click", ".js-del-notice", function () {
    const id = Number($(this).data("id"));
    STATE.notices = STATE.notices.filter(n => n.id !== id);
    renderAll();
    showToast("Notice removed.");
  });

  $(document).on("click", ".js-approve-adm", function () {
    const id = $(this).data("id");
    const row = STATE.admissions.find(a => a.id === id);
    if (row) row.status = "Approved";
    renderAll();
    showToast(`Admission ${id} approved.`);
  });

  $(document).on("click", ".js-resolve-ticket", function () {
    const id = $(this).data("id");
    const row = STATE.tickets.find(t => t.id === id);
    if (row) row.status = "Resolved";
    renderAll();
    showToast(`Ticket ${id} marked resolved.`);
  });

  $("#v1SettingsForm").on("submit", function (e) {
    e.preventDefault();
    STATE.identity.name = $("#setInstName").val();
    STATE.identity.eiin = $("#setEiin").val();
    STATE.identity.code = $("#setCode").val();
    STATE.identity.mpo = $("#setMpo").val();
    STATE.identity.phone = $("#setPhone").val();
    STATE.identity.email = $("#setEmail").val();
    showToast("Institution identity settings saved.");
  });

  renderAll();
});
