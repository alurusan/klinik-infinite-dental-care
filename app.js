(function () {
  "use strict";

  var data = window.CLINIC_DATA;

  function buildWaUrl(message) {
    var phone = data && data.clinic ? data.clinic.whatsappNumber : "6287777766040";
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
  }

  function trackEvent(eventName, label) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      event_label: label || ""
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getDefaultBookingDate() {
    var d = new Date();
    var yyyy = d.getFullYear();
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    var dd = String(d.getDate()).padStart(2, "0");
    return yyyy + "-" + mm + "-" + dd;
  }

  function formatDateIndonesian(isoDate, shortDay) {
    if (!isoDate || isoDate.indexOf("-") === -1) return isoDate || "-";
    var parts = isoDate.split("-");
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10) - 1;
    var day = parseInt(parts[2], 10);
    var dateObj = new Date(y, m, day);
    var days = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
    var monthsShort = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    var monthsLong = [
      "Januari", "Februari", "Maret", "April", "Mei", "Juni",
      "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];
    if (shortDay) {
      return days[dateObj.getDay()] + ", " + day + " " + monthsShort[m] + " " + y;
    }
    return day + " " + (monthsLong[m] || parts[1]) + " " + y;
  }

  function buildReservationMessage(fields) {
    var lines = [
      "Halo Admin Klinik Infinite Dental Care Bandung (Jl. Sunda 55-61), saya ingin booking jadwal perawatan:",
      "",
      "- Nama: " + fields.name,
      "- No. HP / WA: " + fields.phone,
      "- Treatment: " + fields.treatment
    ];
    if (fields.doctor) {
      lines.push("- Preferensi Dokter: " + fields.doctor);
    }
    lines.push("- Tanggal: " + formatDateIndonesian(fields.date, false));
    lines.push("- Jam: " + fields.time);
    lines.push("");
    lines.push("Mohon info ketersediaan slot dan promo yang berlaku. Terima kasih.");
    return lines.join("\n");
  }

  /* ------------------------------------------------------------------------
     1. Hero Real Clinic Room Switcher & 3-Room Interior Gallery
     ------------------------------------------------------------------------ */
  function initClinicRooms() {
    if (!data || !Array.isArray(data.clinicRooms) || !data.clinicRooms.length) return;

    var heroImg = document.getElementById("hero-room-img");
    var heroTitle = document.getElementById("hero-room-title");
    var heroCaption = document.getElementById("hero-room-caption");
    var tabsWrap = document.getElementById("hero-room-tabs");

    if (tabsWrap) {
      tabsWrap.addEventListener("click", function (e) {
        var tab = e.target.closest("[data-room-index]");
        if (!tab) return;
        var idx = parseInt(tab.getAttribute("data-room-index"), 10);
        var room = data.clinicRooms[idx];
        if (!room) return;

        tabsWrap.querySelectorAll("[data-room-index]").forEach(function (t) {
          var active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });

        if (heroImg) {
          heroImg.src = room.image;
          heroImg.alt = room.alt;
          heroImg.width = room.width;
          heroImg.height = room.height;
        }
        if (heroTitle) heroTitle.textContent = room.title;
        if (heroCaption) heroCaption.textContent = room.caption;
        trackEvent("hero_room_switch", room.id);
      });
    }

    var roomsGrid = document.getElementById("clinic-rooms-grid");
    if (roomsGrid) {
      roomsGrid.innerHTML = data.clinicRooms
        .map(function (room) {
          return (
            '<figure class="room-card">' +
            '<img src="' +
            escapeHtml(room.image) +
            '" alt="' +
            escapeHtml(room.alt) +
            '" width="' +
            room.width +
            '" height="' +
            room.height +
            '" loading="lazy" decoding="async">' +
            "<figcaption>" +
            "<h3>" +
            escapeHtml(room.title) +
            "</h3>" +
            "<p>" +
            escapeHtml(room.caption) +
            "</p>" +
            "</figcaption>" +
            "</figure>"
          );
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     2. Smart Mobile Sticky CTA (Hides while Hero is visible)
     ------------------------------------------------------------------------ */
  function initSmartMobileSticky() {
    var sticky = document.getElementById("mobile-sticky-bar");
    var hero = document.getElementById("hero");
    if (!sticky || !hero) return;

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            sticky.classList.toggle("is-hidden", entry.isIntersecting);
          });
        },
        { threshold: 0.08 }
      );
      observer.observe(hero);
    } else {
      sticky.classList.remove("is-hidden");
    }
  }

  /* ------------------------------------------------------------------------
     3. Quick Schedule Bar & Booking Modal (with Indonesian Date Display)
     ------------------------------------------------------------------------ */
  var bookingModal = null;
  var bookingTriggerEl = null;

  function syncReadableDate(inputId, labelId) {
    var input = document.getElementById(inputId);
    var label = document.getElementById(labelId);
    if (!input || !label) return;
    label.textContent = input.value ? formatDateIndonesian(input.value, true) : "";
  }

  function populateSelectOptions() {
    if (!data) return;

    ["qs-treatment", "modal-treatment"].forEach(function (id) {
      var sel = document.getElementById(id);
      if (!sel || !Array.isArray(data.bookingTreatments)) return;
      sel.innerHTML = data.bookingTreatments
        .map(function (t) {
          return '<option value="' + escapeHtml(t) + '">' + escapeHtml(t) + "</option>";
        })
        .join("");
    });

    ["qs-time", "modal-time"].forEach(function (id) {
      var sel = document.getElementById(id);
      if (!sel || !Array.isArray(data.bookingTimeSlots)) return;
      sel.innerHTML = data.bookingTimeSlots
        .map(function (slot) {
          var selected = slot === "10.00 WIB" ? " selected" : "";
          return '<option value="' + escapeHtml(slot) + '"' + selected + ">" + escapeHtml(slot) + "</option>";
        })
        .join("");
    });

    var docSelect = document.getElementById("modal-doctor");
    if (docSelect && Array.isArray(data.doctors)) {
      docSelect.innerHTML =
        '<option value="">Dokter yang tersedia sesuai jadwal</option>' +
        data.doctors
          .map(function (doc) {
            return '<option value="' + escapeHtml(doc.name) + '">' + escapeHtml(doc.name) + " (" + escapeHtml(doc.focus) + ")</option>";
          })
          .join("");
    }

    var today = getDefaultBookingDate();
    [
      ["qs-date", "qs-date-readable"],
      ["modal-date", "modal-date-readable"]
    ].forEach(function (pair) {
      var input = document.getElementById(pair[0]);
      if (!input) return;
      input.min = today;
      input.value = today;
      syncReadableDate(pair[0], pair[1]);
      input.addEventListener("change", function () {
        syncReadableDate(pair[0], pair[1]);
      });
    });
  }

  function showReservationPreview(fields) {
    var msg = buildReservationMessage(fields);
    var previewCard = document.getElementById("wa-preview-card");
    var previewText = document.getElementById("wa-preview-text");
    var directLink = document.getElementById("wa-direct-link");
    var copyStatus = document.getElementById("copy-wa-status");

    if (previewText) previewText.textContent = msg;
    if (directLink) directLink.href = buildWaUrl(msg);
    if (copyStatus) copyStatus.hidden = true;
    if (previewCard) {
      previewCard.hidden = false;
      previewCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    trackEvent("submit_form_booking", fields.treatment + " | " + fields.date + " " + fields.time);
  }

  function openBookingModal(options, triggerEl) {
    bookingModal = document.getElementById("booking-modal");
    if (!bookingModal) return;

    bookingTriggerEl = triggerEl || document.activeElement;
    var opts = options || {};

    var modalName = document.getElementById("modal-name");
    var modalTreatment = document.getElementById("modal-treatment");
    var modalDoctor = document.getElementById("modal-doctor");
    var modalDate = document.getElementById("modal-date");
    var modalTime = document.getElementById("modal-time");
    var modalError = document.getElementById("modal-form-error");
    var previewCard = document.getElementById("wa-preview-card");

    if (modalError) modalError.hidden = true;
    if (previewCard) previewCard.hidden = true;

    if (opts.date && modalDate) {
      modalDate.value = opts.date;
      syncReadableDate("modal-date", "modal-date-readable");
    }
    if (opts.time && modalTime) {
      modalTime.value = opts.time;
    }

    if (opts.treatment && modalTreatment) {
      var found = false;
      for (var i = 0; i < modalTreatment.options.length; i++) {
        if (modalTreatment.options[i].value === opts.treatment) {
          modalTreatment.selectedIndex = i;
          found = true;
          break;
        }
      }
      if (!found) {
        var extraOpt = document.createElement("option");
        extraOpt.value = opts.treatment;
        extraOpt.textContent = opts.treatment;
        modalTreatment.appendChild(extraOpt);
        modalTreatment.value = opts.treatment;
      }
    }

    if (modalDoctor) {
      modalDoctor.value = opts.doctor || "";
    }

    bookingModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalName) modalName.focus();
  }

  function closeBookingModal() {
    bookingModal = document.getElementById("booking-modal");
    if (!bookingModal || bookingModal.hidden) return;
    bookingModal.hidden = true;
    document.body.style.overflow = "";
    if (bookingTriggerEl && typeof bookingTriggerEl.focus === "function") {
      bookingTriggerEl.focus();
    }
  }

  function initBookingSystem() {
    populateSelectOptions();

    var quickForm = document.getElementById("hero-quick-schedule");
    if (quickForm) {
      quickForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var treatment = document.getElementById("qs-treatment").value;
        var date = document.getElementById("qs-date").value;
        var time = document.getElementById("qs-time").value;
        openBookingModal(
          { treatment: treatment, date: date, time: time },
          document.getElementById("qs-submit-btn")
        );
      });
    }

    var modalForm = document.getElementById("modal-booking-form");
    var modalError = document.getElementById("modal-form-error");
    if (modalForm) {
      modalForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = document.getElementById("modal-name").value.trim();
        var phone = document.getElementById("modal-phone").value.trim();
        var treatment = document.getElementById("modal-treatment").value;
        var doctor = document.getElementById("modal-doctor").value;
        var date = document.getElementById("modal-date").value;
        var time = document.getElementById("modal-time").value;

        if (!name || !phone || !date) {
          if (modalError) {
            modalError.textContent = "Mohon isi nama pasien, nomor WhatsApp, dan tanggal kunjungan terlebih dahulu.";
            modalError.hidden = false;
          }
          return;
        }
        if (modalError) modalError.hidden = true;

        showReservationPreview({
          name: name,
          phone: phone,
          treatment: treatment,
          doctor: doctor,
          date: date,
          time: time
        });
      });
    }

    var copyBtn = document.getElementById("copy-wa-message");
    var copyStatus = document.getElementById("copy-wa-status");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var previewText = document.getElementById("wa-preview-text");
        if (!previewText) return;
        var text = previewText.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            if (copyStatus) {
              copyStatus.textContent = "Pesan reservasi berhasil disalin.";
              copyStatus.hidden = false;
            }
          }).catch(function () {
            if (copyStatus) {
              copyStatus.textContent = "Gunakan tombol Buka & Kirim di WhatsApp di atas.";
              copyStatus.hidden = false;
            }
          });
        } else if (copyStatus) {
          copyStatus.textContent = "Gunakan tombol Buka & Kirim di WhatsApp di atas.";
          copyStatus.hidden = false;
        }
      });
    }

    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-open-booking]");
      if (!trigger) return;
      var treatment = trigger.getAttribute("data-booking-treatment") || "";
      var doctor = trigger.getAttribute("data-booking-doctor") || "";
      openBookingModal({ treatment: treatment, doctor: doctor }, trigger);
    });

    var closeBtn = document.getElementById("booking-modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeBookingModal);

    var modalEl = document.getElementById("booking-modal");
    if (modalEl) {
      modalEl.addEventListener("click", function (e) {
        if (e.target.hasAttribute("data-close-booking")) {
          closeBookingModal();
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeBookingModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Mobile Menu Toggle
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    var toggle = document.getElementById("mobile-menu-toggle");
    var menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      menu.hidden = !open;
    }

    toggle.addEventListener("click", function () {
      var currentlyOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!currentlyOpen);
    });

    menu.addEventListener("click", function (e) {
      if (e.target.closest("a") || e.target.closest("button")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Render Signature Promos, Priority Treatments & Catalog
     ------------------------------------------------------------------------ */
  function renderTreatments() {
    var sigContainer = document.getElementById("signature-promo-list");
    var keyContainer = document.getElementById("key-treatments-list");
    var tableBody = document.getElementById("all-treatments-body");

    if (!data || !Array.isArray(data.signaturePromos)) {
      if (sigContainer) {
        sigContainer.innerHTML =
          '<div class="status-message">Data layanan tidak dapat dimuat. Silakan muat ulang halaman atau hubungi admin via <a href="https://wa.me/6287777766040" target="_blank" rel="noopener noreferrer">WhatsApp 0877-7776-6040</a>.</div>';
      }
      return;
    }

    if (sigContainer) {
      sigContainer.innerHTML = data.signaturePromos
        .map(function (item, idx) {
          var isFlagship = idx === 0;
          var ctaClass = isFlagship ? "btn btn-light btn-lg" : "btn btn-primary btn-lg";
          return (
            '<article class="promo-card' +
            (isFlagship ? " is-flagship" : "") +
            '" id="promo-' +
            escapeHtml(item.id) +
            '">' +
            '<div class="promo-media-wrap">' +
            '<button type="button" class="promo-ba-trigger" data-open-case="' +
            escapeHtml(item.caseId) +
            '" aria-label="Perbesar perbandingan sebelum dan sesudah ' +
            escapeHtml(item.name) +
            '">' +
            '<img src="' +
            escapeHtml(item.image) +
            '" alt="' +
            escapeHtml(item.imageAlt) +
            '" width="' +
            item.imageWidth +
            '" height="' +
            item.imageHeight +
            '" loading="lazy" decoding="async">' +
            '<span class="ba-corner ba-corner-left">Sebelum</span>' +
            '<span class="ba-corner ba-corner-right">Sesudah</span>' +
            "</button>" +
            (isFlagship
              ? '<button type="button" class="preview-link-btn" data-open-case="' +
                escapeHtml(item.caseId) +
                '">' +
                escapeHtml(item.previewLabel) +
                "</button>"
              : "") +
            "</div>" +
            '<div class="promo-body">' +
            "<div>" +
            '<div class="promo-top">' +
            '<span class="promo-tag">' +
            escapeHtml(item.badge) +
            "</span>" +
            '<span class="promo-duration">' +
            escapeHtml(item.duration) +
            "</span>" +
            "</div>" +
            "<h3>" +
            escapeHtml(item.name) +
            "</h3>" +
            '<p class="promo-desc">' +
            escapeHtml(item.summary) +
            "</p>" +
            '<p class="promo-suitable"><strong>Cocok untuk:</strong> ' +
            escapeHtml(item.suitableFor) +
            "</p>" +
            "</div>" +
            '<div class="promo-footer">' +
            '<div class="promo-price-row">' +
            '<span class="price-normal" aria-label="Harga normal ' +
            escapeHtml(item.normalPrice) +
            '">' +
            escapeHtml(item.normalPrice) +
            "</span>" +
            '<span class="price-promo">' +
            escapeHtml(item.promoPrice) +
            "</span>" +
            '<span class="price-save">' +
            escapeHtml(item.savings) +
            "</span>" +
            "</div>" +
            '<div class="promo-actions">' +
            '<button type="button" class="' +
            ctaClass +
            '" data-open-booking data-booking-treatment="' +
            escapeHtml(item.bookingValue) +
            '" data-track="promo_click" data-track-label="' +
            escapeHtml(item.id) +
            '">' +
            escapeHtml(item.ctaLabel) +
            "</button>" +
            (!isFlagship
              ? '<button type="button" class="preview-link-btn" data-open-case="' +
                escapeHtml(item.caseId) +
                '">' +
                escapeHtml(item.previewLabel) +
                "</button>"
              : "") +
            "</div>" +
            "</div>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    if (keyContainer && Array.isArray(data.keyTreatments)) {
      keyContainer.innerHTML = data.keyTreatments
        .map(function (item) {
          return (
            '<article class="key-card" id="treatment-' +
            escapeHtml(item.id) +
            '">' +
            "<div>" +
            '<span class="key-card-cat">' +
            escapeHtml(item.category) +
            "</span>" +
            "<h4>" +
            escapeHtml(item.name) +
            "</h4>" +
            '<p class="key-card-desc">' +
            escapeHtml(item.description) +
            "</p>" +
            "</div>" +
            '<div class="key-card-footer">' +
            '<p class="key-card-price">' +
            escapeHtml(item.priceText) +
            "</p>" +
            '<button type="button" class="btn btn-secondary btn-lg btn-full" data-open-booking data-booking-treatment="' +
            escapeHtml(item.bookingValue) +
            '" data-track="booking_modal_open" data-track-label="key_' +
            escapeHtml(item.id) +
            '">' +
            escapeHtml(item.ctaLabel) +
            "</button>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    if (tableBody && Array.isArray(data.allTreatments)) {
      tableBody.innerHTML = data.allTreatments
        .map(function (row) {
          return (
            "<tr>" +
            "<td><strong>" +
            escapeHtml(row.name) +
            "</strong></td>" +
            "<td>" +
            escapeHtml(row.category) +
            "</td>" +
            "<td>" +
            escapeHtml(row.price) +
            "</td>" +
            '<td><button type="button" class="table-action-btn" data-open-booking data-booking-treatment="' +
            escapeHtml(row.bookingValue) +
            '" data-track="booking_modal_open" data-track-label="table_' +
            escapeHtml(row.name) +
            '">Pilih Jadwal</button></td>' +
            "</tr>"
          );
        })
        .join("");
    }

    var drawerBtn = document.getElementById("toggle-all-treatments");
    var drawerPanel = document.getElementById("all-treatments-panel");
    if (drawerBtn && drawerPanel) {
      drawerBtn.addEventListener("click", function () {
        var expanded = drawerBtn.getAttribute("aria-expanded") === "true";
        drawerBtn.setAttribute("aria-expanded", String(!expanded));
        drawerPanel.hidden = expanded;
        var icon = drawerBtn.querySelector(".toggle-icon");
        if (icon) icon.textContent = expanded ? "+" : "−";
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Clinical Cases Gallery & Accessible Lightbox
     ------------------------------------------------------------------------ */
  var activeFilter = "all";
  var showAllCases = false;
  var currentFilteredCases = [];
  var currentLightboxIndex = -1;
  var lastFocusedEl = null;

  function initCasesAndLightbox() {
    var grid = document.getElementById("cases-grid");
    var statusEl = document.getElementById("case-status");
    var filtersWrap = document.getElementById("case-filters");
    var toggleMoreBtn = document.getElementById("toggle-more-cases");

    if (!grid) return;

    if (!data || !Array.isArray(data.cases)) {
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent =
          "Galeri kasus gagal dimuat. Muat ulang halaman atau hubungi admin di WhatsApp 0877-7776-6040.";
      }
      return;
    }

    var counts = { all: data.cases.length };
    data.cases.forEach(function (c) {
      counts[c.category] = (counts[c.category] || 0) + 1;
    });
    Object.keys(counts).forEach(function (key) {
      var badge = document.querySelector('[data-count="' + key + '"]');
      if (badge) badge.textContent = String(counts[key]);
    });

    function renderGrid() {
      currentFilteredCases =
        activeFilter === "all"
          ? data.cases.slice()
          : data.cases.filter(function (c) {
              return c.category === activeFilter;
            });

      if (currentFilteredCases.length === 0) {
        grid.innerHTML = "";
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.innerHTML =
            'Belum ada foto kasus pada kategori ini. <button type="button" class="table-action-btn" id="reset-case-filter">Tampilkan semua kasus</button>.';
          var resetBtn = document.getElementById("reset-case-filter");
          if (resetBtn) {
            resetBtn.addEventListener("click", function () {
              setFilter("all");
            });
          }
        }
        if (toggleMoreBtn) toggleMoreBtn.hidden = true;
        return;
      }

      if (statusEl) statusEl.hidden = true;

      var limit = activeFilter === "all" && !showAllCases ? 10 : currentFilteredCases.length;
      var visibleItems = currentFilteredCases.slice(0, limit);

      grid.innerHTML = visibleItems
        .map(function (c) {
          return (
            '<button type="button" class="case-card" data-case-id="' +
            escapeHtml(c.id) +
            '" aria-label="Lihat detail kasus ' +
            escapeHtml(c.title) +
            '">' +
            '<span class="case-thumb">' +
            '<img src="' +
            escapeHtml(c.image) +
            '" alt="' +
            escapeHtml(c.title) +
            " - " +
            escapeHtml(c.categoryLabel) +
            '" width="' +
            c.width +
            '" height="' +
            c.height +
            '" loading="lazy" decoding="async">' +
            "</span>" +
            '<span class="case-meta">' +
            '<span class="case-cat">' +
            escapeHtml(c.categoryLabel) +
            "</span>" +
            '<span class="case-title">' +
            escapeHtml(c.title) +
            "</span>" +
            "</span>" +
            "</button>"
          );
        })
        .join("");

      if (toggleMoreBtn) {
        if (activeFilter === "all" && currentFilteredCases.length > 10) {
          toggleMoreBtn.hidden = false;
          toggleMoreBtn.textContent = showAllCases
            ? "Ringkas Galeri (10 Kasus Utama)"
            : "Tampilkan Semua " + currentFilteredCases.length + " Kasus";
        } else {
          toggleMoreBtn.hidden = true;
        }
      }
    }

    function setFilter(nextFilter) {
      activeFilter = nextFilter;
      showAllCases = false;
      if (filtersWrap) {
        var btns = filtersWrap.querySelectorAll(".filter-btn");
        btns.forEach(function (b) {
          var isMatch = b.getAttribute("data-filter") === nextFilter;
          b.classList.toggle("is-active", isMatch);
          b.setAttribute("aria-pressed", String(isMatch));
        });
      }
      renderGrid();
    }

    if (filtersWrap) {
      filtersWrap.addEventListener("click", function (e) {
        var btn = e.target.closest(".filter-btn");
        if (!btn) return;
        setFilter(btn.getAttribute("data-filter"));
      });
    }

    if (toggleMoreBtn) {
      toggleMoreBtn.addEventListener("click", function () {
        showAllCases = !showAllCases;
        renderGrid();
      });
    }

    // Lightbox & interactive slider controls
    var lightbox = document.getElementById("case-lightbox");
    var lbImg = document.getElementById("lightbox-img");
    var lbBaStage = document.getElementById("lightbox-ba-stage");
    var lbBaRange = document.getElementById("lb-ba-range");
    var lbBaWrap = document.getElementById("lb-ba-before-wrap");
    var lbBaDivider = document.getElementById("lb-ba-divider");
    var lbTitle = document.getElementById("lightbox-title");
    var lbCat = document.getElementById("lightbox-category");
    var lbNote = document.getElementById("lightbox-note");
    var lbBookBtn = document.getElementById("lightbox-booking-btn");
    var lbClose = document.getElementById("lightbox-close");
    var lbPrev = document.getElementById("lightbox-prev");
    var lbNext = document.getElementById("lightbox-next");

    function updateLbSlider(val) {
      if (!lbBaWrap || !lbBaDivider) return;
      var clamped = Math.max(5, Math.min(95, Number(val)));
      lbBaWrap.style.clipPath = "inset(0 " + (100 - clamped) + "% 0 0)";
      lbBaDivider.style.left = clamped + "%";
    }

    if (lbBaRange) {
      lbBaRange.addEventListener("input", function (e) {
        updateLbSlider(e.target.value);
      });
    }

    function updateLightboxContent(item) {
      if (!item || !lightbox) return;
      lbCat.textContent = item.categoryLabel;
      lbTitle.textContent = item.title;
      lbNote.textContent = item.note;
      if (lbBookBtn) {
        lbBookBtn.setAttribute("data-booking-treatment", item.bookingValue || "");
      }

      if (item.interactiveSlider && lbBaStage) {
        lbBaStage.hidden = false;
        lbImg.hidden = true;
        if (lbBaRange) {
          lbBaRange.value = "50";
          updateLbSlider(50);
        }
      } else {
        if (lbBaStage) lbBaStage.hidden = true;
        lbImg.hidden = false;
        lbImg.src = item.image;
        lbImg.alt = item.title + " - " + item.categoryLabel;
        lbImg.width = item.width;
        lbImg.height = item.height;
      }
    }

    function openLightboxById(caseId, triggerEl) {
      var list = currentFilteredCases.length > 0 ? currentFilteredCases : data.cases;
      var idx = list.findIndex(function (c) {
        return c.id === caseId;
      });
      if (idx === -1) {
        list = data.cases;
        idx = list.findIndex(function (c) {
          return c.id === caseId;
        });
      }
      if (idx === -1 || !lightbox) return;

      lastFocusedEl = triggerEl || document.activeElement;
      currentLightboxIndex = idx;
      currentFilteredCases = list;
      updateLightboxContent(list[idx]);

      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus();
      trackEvent("case_open", caseId);
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    function stepLightbox(delta) {
      if (!currentFilteredCases.length) return;
      currentLightboxIndex =
        (currentLightboxIndex + delta + currentFilteredCases.length) % currentFilteredCases.length;
      updateLightboxContent(currentFilteredCases[currentLightboxIndex]);
    }

    grid.addEventListener("click", function (e) {
      var card = e.target.closest(".case-card");
      if (!card) return;
      openLightboxById(card.getAttribute("data-case-id"), card);
    });

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-open-case]");
      if (!btn) return;
      openLightboxById(btn.getAttribute("data-open-case"), btn);
    });

    if (lbBookBtn) {
      lbBookBtn.addEventListener("click", function () {
        var tr = lbBookBtn.getAttribute("data-booking-treatment") || "";
        closeLightbox();
        openBookingModal({ treatment: tr }, lbBookBtn);
      });
    }

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { stepLightbox(-1); });
    if (lbNext) lbNext.addEventListener("click", function () { stepLightbox(1); });

    if (lightbox) {
      lightbox.addEventListener("click", function (e) {
        if (e.target.hasAttribute("data-close-lightbox")) {
          closeLightbox();
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });

    renderGrid();
  }

  /* ------------------------------------------------------------------------
     7. Render Doctors (with Specialty Filter + Direct Booking) & Facilities
     ------------------------------------------------------------------------ */
  function initDoctorsAndFacilities() {
    var docWrap = document.getElementById("doctors-list");
    var docFilters = document.getElementById("doctor-filters");
    var facWrap = document.getElementById("facilities-list");

    function renderDoctors(group) {
      if (!docWrap || !data || !Array.isArray(data.doctors)) return;
      var items =
        group === "all"
          ? data.doctors
          : data.doctors.filter(function (d) {
              return d.group === group;
            });

      docWrap.innerHTML = items
        .map(function (doc) {
          return (
            '<article class="doctor-card">' +
            '<div class="doctor-top">' +
            '<div class="doctor-avatar" aria-hidden="true">' +
            escapeHtml(doc.initials) +
            "</div>" +
            '<div class="doctor-info">' +
            "<h4>" +
            escapeHtml(doc.name) +
            "</h4>" +
            '<p class="doctor-focus">' +
            escapeHtml(doc.focus) +
            "</p>" +
            '<p class="doctor-schedule">' +
            escapeHtml(doc.schedule) +
            "</p>" +
            "</div>" +
            "</div>" +
            '<button type="button" class="btn btn-secondary btn-sm btn-full" data-open-booking data-booking-doctor="' +
            escapeHtml(doc.name) +
            '" data-track="booking_modal_open" data-track-label="doctor_' +
            escapeHtml(doc.initials) +
            '">Booking Jadwal Dokter Ini</button>' +
            "</article>"
          );
        })
        .join("");
    }

    if (docFilters) {
      docFilters.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-doc-filter]");
        if (!btn) return;
        var nextGroup = btn.getAttribute("data-doc-filter");
        docFilters.querySelectorAll("[data-doc-filter]").forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderDoctors(nextGroup);
      });
    }

    renderDoctors("all");

    if (facWrap && data && Array.isArray(data.facilities)) {
      facWrap.innerHTML = data.facilities
        .map(function (f) {
          return (
            '<div class="facility-item">' +
            "<h4>" +
            escapeHtml(f.title) +
            "</h4>" +
            "<p>" +
            escapeHtml(f.detail) +
            "</p>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     8. Render Accessible FAQ Accordion
     ------------------------------------------------------------------------ */
  function renderFaqs() {
    var faqWrap = document.getElementById("faq-list");
    if (!faqWrap || !data || !Array.isArray(data.faqs)) return;

    faqWrap.innerHTML = data.faqs
      .map(function (item, idx) {
        var isFirst = idx === 0;
        var panelId = "faq-panel-" + idx;
        return (
          '<div class="faq-item">' +
          '<button type="button" class="faq-trigger" aria-expanded="' +
          String(isFirst) +
          '" aria-controls="' +
          panelId +
          '">' +
          "<span>" +
          escapeHtml(item.q) +
          "</span>" +
          '<span class="faq-icon" aria-hidden="true">' +
          (isFirst ? "−" : "+") +
          "</span>" +
          "</button>" +
          '<div class="faq-panel" id="' +
          panelId +
          '"' +
          (isFirst ? "" : " hidden") +
          ">" +
          "<p>" +
          escapeHtml(item.a) +
          "</p>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    faqWrap.addEventListener("click", function (e) {
      var trigger = e.target.closest(".faq-trigger");
      if (!trigger) return;
      var expanded = trigger.getAttribute("aria-expanded") === "true";
      var panel = document.getElementById(trigger.getAttribute("aria-controls"));
      var icon = trigger.querySelector(".faq-icon");
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
      if (icon) icon.textContent = expanded ? "+" : "−";
    });
  }

  /* ------------------------------------------------------------------------
     9. Conversion Event Tracking
     ------------------------------------------------------------------------ */
  function initTracking() {
    document.addEventListener("click", function (e) {
      var el = e.target.closest("[data-track]");
      if (!el) return;
      trackEvent(el.getAttribute("data-track"), el.getAttribute("data-track-label"));
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initClinicRooms();
    initSmartMobileSticky();
    initBookingSystem();
    initMobileMenu();
    renderTreatments();
    initCasesAndLightbox();
    initDoctorsAndFacilities();
    renderFaqs();
    initTracking();

    var yearEl = document.getElementById("copyright-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  });
})();
