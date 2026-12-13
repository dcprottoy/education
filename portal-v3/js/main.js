/* ============================================================================
   PORTAL V3 — Interactive Scripts (jQuery + Bootstrap 5)
   ============================================================================ */

$(function () {

  // ---- Navbar scroll effect ----
  function handleNavScroll() {
    if ($(window).scrollTop() > 50) {
      $("#mainNav").addClass("scrolled");
    } else {
      $("#mainNav").removeClass("scrolled");
    }
  }
  $(window).on("scroll.nav", handleNavScroll);
  handleNavScroll();

  // ---- Animated counters ----
  function animateCounter($el) {
    const target = parseInt($el.data("target"), 10);
    const suffix = $el.data("suffix") || "";
    const duration = 1800;
    const increment = target / (duration / 16);
    let current = 0;

    function update() {
      current += increment;
      if (current < target) {
        $el.text(Math.ceil(current).toLocaleString("en-US") + suffix);
        requestAnimationFrame(update);
      } else {
        $el.text(target.toLocaleString("en-US") + suffix);
      }
    }
    update();
  }

  if ($(".counter").length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter($(entry.target));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.45 });

    $(".counter").each(function () {
      observer.observe(this);
    });
  }

  // ---- Active nav link on scroll ----
  function highlightNav() {
    const scrollY = $(window).scrollTop();
    $("section[id]").each(function () {
      const sectionTop = $(this).offset().top - 110;
      const sectionHeight = $(this).outerHeight();
      const sectionId = $(this).attr("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        $(".navbar-nav .nav-link").removeClass("active");
        $(`.navbar-nav .nav-link[href="#${sectionId}"]`).addClass("active");
      }
    });
  }
  $(window).on("scroll.navHighlight", highlightNav);

  // ---- Smooth scroll for anchor links ----
  $(document).on("click", 'a[href^="#"]', function (e) {
    const target = $(this).attr("href");
    if (target.length > 1 && $(target).length) {
      e.preventDefault();
      $("html, body").animate({ scrollTop: $(target).offset().top - 64 }, 550);
      if ($(".navbar-collapse").hasClass("show")) {
        $(".navbar-collapse").collapse("hide");
      }
    }
  });

  // ---- Notice Board: category filter ----
  $(".notice-filter-pill").on("click", function () {
    $(".notice-filter-pill").removeClass("active");
    $(this).addClass("active");
    const cat = $(this).data("cat");
    let count = 0;

    $(".notice-item-wrap").each(function () {
      if (cat === "all" || $(this).data("cat") === cat) {
        $(this).show();
        count++;
      } else {
        $(this).hide();
      }
    });
    $("#noticeVisibleCount").text(count);
  });

  // ---- Notice Modal Reader (triggered from Notice Board OR Hero Ticker) ----
  const noticeModalEl = document.getElementById("noticeDetailModal");
  const noticeModal = noticeModalEl ? new bootstrap.Modal(noticeModalEl) : null;

  $(document).on("click", ".js-notice-open", function () {
    if (!noticeModal) return;
    $("#modalNoticeBadge").text($(this).data("badge") || "বিজ্ঞপ্তি");
    $("#modalNoticeDate").text($(this).data("date") || "");
    $("#modalNoticeTitle").text($(this).data("title") || "");
    $("#modalNoticeBody").text($(this).data("body") || "");
    noticeModal.show();
  });

  // ---- Download Item Interactive Feedback ----
  $(".js-download-toast").on("click", function (e) {
    e.preventDefault();
    const docName = $(this).data("doc");
    $("#downloadToastMsg").text(`"${docName}" প্রস্তুত করা হয়েছে (ডেমো ডাউনলোড)।`);
    const toastEl = document.getElementById("downloadToast");
    if (toastEl) new bootstrap.Toast(toastEl).show();
  });

  // ---- School / Madrasa Wing Level Filter ----
  $("#schoolLevelFilter button").on("click", function () {
    $("#schoolLevelFilter button").removeClass("active");
    $(this).addClass("active");
    const level = $(this).data("level");

    $(".school-level-group").each(function () {
      if (level === "all" || $(this).data("level") === level) {
        $(this).slideDown(260);
      } else {
        $(this).slideUp(260);
      }
    });
  });

  // ---- Class Schedule Table: Stream Filter & Live Search ----
  function filterClassRows() {
    const dept = $("#classFilter button.active").data("dept") || "all";
    const query = ($("#classSearch").val() || "").toLowerCase().trim();
    let visible = 0;

    $(".class-row").each(function () {
      const matchesDept = dept === "all" || $(this).data("dept") === dept;
      const matchesText = !query || $(this).text().toLowerCase().includes(query);
      if (matchesDept && matchesText) {
        $(this).show();
        visible++;
      } else {
        $(this).hide();
      }
    });
    $("#visibleCount").text(visible);
  }

  $("#classFilter button").on("click", function () {
    $("#classFilter button").removeClass("active");
    $(this).addClass("active");
    filterClassRows();
  });

  $("#classSearch").on("input", filterClassRows);

  // ---- Instant Result Verification Console (Rolls: 101, 102, 103) ----
  const SAMPLE_RESULTS = {
    "101": { name: "তানভীর আহমেদ", cls: "দাখিল ১০ম (বিজ্ঞান)", gpa: "5.00 (A+)", status: "উত্তীর্ণ · ১ম স্থান" },
    "102": { name: "নুসরাত জাহান", cls: "দাখিল ১০ম (সাধারণ)", gpa: "4.89 (A)", status: "উত্তীর্ণ · ৪র্থ স্থান" },
    "103": { name: "মাহমুদুল হাসান", cls: "আলিম ১ম বর্ষ", gpa: "4.75 (A)", status: "উত্তীর্ণ · মেধা তালিকা" }
  };

  function checkRollResult() {
    const roll = ($("#v3ResultRoll").val() || "").trim();
    const res = SAMPLE_RESULTS[roll];
    if (!res) {
      $("#v3ResultOutput").html(
        `<span class="text-warning"><i class="bi bi-exclamation-triangle me-1"></i>রোল "${roll || "খালি"}" পাওয়া যায়নি। নমুনা রোল <strong>101</strong>, <strong>102</strong>, বা <strong>103</strong> দিয়ে চেষ্টা করুন।</span>`
      );
      return;
    }
    $("#v3ResultOutput").html(`
      <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
        <div>
          <div class="fw-bold text-warning fs-6">${res.name} (রোল: ${roll})</div>
          <div class="small text-white-50">${res.cls}</div>
        </div>
        <span class="badge rounded-pill bg-success px-3 py-2">${res.status}</span>
      </div>
      <div class="mt-2 pt-2 border-top border-white border-opacity-10 small">
        মোট জিপিএ: <strong class="text-white">${res.gpa}</strong>
      </div>
    `);
  }

  $("#btnV3ResultCheck").on("click", checkRollResult);
  $("#v3ResultRoll").on("keypress", function (e) {
    if (e.which === 13) checkRollResult();
  });

  // ---- Online Admission Pre-Registration Form ----
  $("#admissionInquiryForm").on("submit", function (e) {
    e.preventDefault();
    const tracking = "Noor-" + Math.floor(100000 + Math.random() * 900000);
    $("#admissionAlert")
      .html(`<i class="bi bi-check-circle-fill me-2"></i>আবেদন গৃহীত হয়েছে! আপনার ট্র্যাকিং নম্বর: <strong>${tracking}</strong>`)
      .removeClass("d-none");
    this.reset();
  });

});
