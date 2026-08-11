/* =========================================================================
   AGORA SPRINGS HOTEL — Interactive Engine (v2)
   Vanilla JS: navigation, hero crossfade slider, room filter, booking engine,
   testimonial slider, gallery lightbox, FAQ accordion, contact handling.
   ========================================================================= */
(function () {
  "use strict";

  /* =====================================================================
     DATA
     ===================================================================== */
  const PHONE = "2348070863696"; // international WhatsApp/phone (no +)

  // Image registry injected inline in index.html. Falls back to file paths
  // so the site still works even if opened without the registry.
  const IMG = window.AgoraImages || {};
  const im = (name) => IMG[name] || "images/" + name;

  const ROOMS = [
    {
      id: "sapphire",
      name: "The Sapphire Studio",
      cat: "Studio",
      price: 85000,
      img: im("room-studio.jpg"),
      short:
        "A refined minimalist studio bathed in soft light — ideal for the solo traveller who prizes calm and simplicity.",
      long: "The Sapphire Studio is our ode to quiet luxury. Natural textures, a plush queen bed and a sculptural reading nook create a serene retreat that resets the mind after a busy Lagos day.",
      amenities: [
        "Queen Bed",
        "High-Speed Wi-Fi",
        "Smart TV",
        "Rain Shower",
        "Espresso Bar",
        "Blackout Curtains",
      ],
      capacity: 2,
    },
    {
      id: "onyx",
      name: "The Onyx Standard",
      cat: "Standard",
      price: 95000,
      img: im("room-standard.jpg"),
      short:
        "Elegant comfort with a queen bed, workspace and warm brass accents — everything you need, nothing you don't.",
      long: "Named for its deep, grounding tones, The Onyx Standard balances a restful bed with a dedicated workspace. Perfect for the business guest who values both focus and repose.",
      amenities: [
        "Queen Bed",
        "Work Desk",
        "High-Speed Wi-Fi",
        "Smart TV",
        "Mini Bar",
        "Rain Shower",
        "Safe",
      ],
      capacity: 2,
    },
    {
      id: "amber",
      name: "The Amber Deluxe",
      cat: "Deluxe",
      price: 120000,
      img: im("room-deluxe.jpg"),
      short:
        "A spacious deluxe suite with a sitting area, king bed and champagne-toned furnishings.",
      long: "The Amber Deluxe opens up with a generous king bed and a relaxed seating lounge. Warm gold accents and a burgundy feature wall make this suite a favourite for longer stays.",
      amenities: [
        "King Bed",
        "Sitting Lounge",
        "High-Speed Wi-Fi",
        "Smart TV",
        "Espresso Bar",
        "Bathrobe",
        "Walk-in Shower",
      ],
      capacity: 3,
    },
    {
      id: "orchid",
      name: "The Orchid Deluxe",
      cat: "Deluxe",
      price: 120000,
      img: im("room-deluxe-2.jpg"),
      short:
        "A romantic four-poster suite in ivory and champagne with burgundy drapery.",
      long: "The Orchid Deluxe is pure romance — a four-poster bed framed in ivory silk and burgundy drapery, crowned by an elegant chandelier. An intimate haven for two.",
      amenities: [
        "Four-poster King Bed",
        "Chandelier",
        "High-Speed Wi-Fi",
        "Smart TV",
        "Bath",
        "Champagne Setup",
        "Concierge",
      ],
      capacity: 2,
    },
    {
      id: "obsidian",
      name: "The Obsidian Executive",
      cat: "Executive",
      price: 145000,
      img: im("room-executive.jpg"),
      short:
        "An executive suite with a separate lounge, dark woods and commanding city views.",
      long: "The Obsidian Executive pairs a private lounge with a sumptuous bedroom in dark wood and deep burgundy. Floor-to-ceiling windows reveal sweeping city views and the golden Lagos dusk.",
      amenities: [
        "King Bed",
        "Separate Lounge",
        "City View",
        "High-Speed Wi-Fi",
        "Smart TV",
        "Espresso Bar",
        "Bathtub",
        "Airport Transfer",
      ],
      capacity: 3,
    },
    {
      id: "royal-agora",
      name: "The Royal Agora",
      cat: "Presidential",
      price: 220000,
      img: im("room-presidential.jpg"),
      short:
        "Our flagship presidential suite — grand, opulent and unmistakably luxurious.",
      long: "The Royal Agora is the crown of the hotel. A canopy bed, marble floors, a dramatic chandelier and a private dining area compose the most exclusive experience in Lagos — with butler service to match.",
      amenities: [
        "Canopy King Bed",
        "Private Dining",
        "Butler Service",
        "Marble Bath",
        "Walk-in Wardrobe",
        "Airport Transfer",
        "Champagne on Arrival",
        "Late Check-out",
      ],
      capacity: 4,
    },
  ];

  const TESTIMONIALS = [
    {
      name: "Tola Adeyemi",
      type: "The Amber Deluxe",
      stars: 5,
      quote:
        "Very amazing. The ambience, quality and staff were top notch excellence. We felt very welcome and at home. Will gladly come back again.",
    },
    {
      name: "James Ikpa",
      type: "The Obsidian Executive",
      stars: 5,
      quote:
        "I enjoyed everything about this place. All the facilities were working perfectly, staff were friendly and helpful. Thumbs up — will definitely recommend.",
    },
    {
      name: "Jimmy Jack",
      type: "The Onyx Standard",
      stars: 5,
      quote:
        "It was really great, no regrets or complaint at all. Worth the drive to Gbagada — it was a pleasure staying at Agora Springs and I look forward to returning.",
    },
    {
      name: "Audrey Parker",
      type: "The Amber Deluxe",
      stars: 5,
      quote:
        "I have stayed at Agora Springs several times. The staff are friendly and always willing to help. The chef is exceptional; every meal is beautifully prepared and delicious.",
    },
    {
      name: "Ivie Ogunbanwo",
      type: "The Amber Deluxe",
      stars: 5,
      quote:
        "My family and I have stayed here many times while in Lagos. It's a homely hotel in a good and safe location with excellent customer service.",
    },
    {
      name: "Emmanuel Owolabi",
      type: "The Onyx Standard",
      stars: 5,
      quote:
        "The ambiance was one of a kind and the level of excellence is top-notch. I hope to check back as soon as I'm in town again. Thanks for your unmatched hospitality.",
    },
  ];

  const GALLERY = [
    { src: im("hero.jpg"), alt: "Hotel exterior at dusk" },
    { src: im("room-presidential.jpg"), alt: "Presidential suite" },
    { src: im("about.jpg"), alt: "Hotel lobby lounge" },
    { src: im("room-executive.jpg"), alt: "Executive suite lounge" },
    { src: im("room-deluxe.jpg"), alt: "Deluxe suite" },
    { src: im("room-deluxe-2.jpg"), alt: "Four-poster suite" },
    { src: im("room-studio.jpg"), alt: "Studio suite" },
    { src: im("room-standard.jpg"), alt: "Standard suite" },
  ];

  /* =====================================================================
     HELPERS
     ===================================================================== */
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const fmtNaira = (n) => "₦" + n.toLocaleString("en-NG");
  const clampDateStr = (d) => d.toISOString().slice(0, 10);

  function todayStr() {
    return clampDateStr(new Date());
  }

  /* =====================================================================
     1. STICKY HEADER + SMOOTH SCROLL
     ===================================================================== */
  const header = $("#siteHeader");
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 40);
    const hint = $("#scrollHint");
    if (hint) hint.style.opacity = window.scrollY > 80 ? "0" : "1";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Smooth scroll with header offset + close mobile menu
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute("href");
    if (id === "#") return;
    const target = $(id);
    if (target) {
      e.preventDefault();
      const top =
        target.getBoundingClientRect().top +
        window.scrollY -
        header.offsetHeight;
      window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
      closeMenu();
    }
  });

  /* =====================================================================
     2. MOBILE MENU
     ===================================================================== */
  const hamburger = $("#hamburger");
  const nav = $("#primaryNav");
  function closeMenu() {
    nav.classList.remove("open");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  }
  hamburger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    hamburger.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", String(open));
  });

  /* =====================================================================
     3. HERO CROSSFADE SLIDER
     Smoothness note: the actual fade is driven by CSS (opacity + visibility
     transitioned together, plus a slow Ken Burns zoom). This JS only toggles
     the `.active` class, guards against mid-transition jumps, and auto-plays.
     ===================================================================== */
  const slides = $$(".slide");
  const dots = $$(".hero-dot");
  let heroIdx = 0,
    heroTimer,
    heroBusy = false;
  const HERO_DWELL = 7000; // ms each slide stays fully visible
  const HERO_FADE = 1600; // ms crossfade (matches CSS)

  function setActive(idx) {
    heroIdx = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === heroIdx));
    dots.forEach((d, i) => d.classList.toggle("active", i === heroIdx));
  }

  function goSlide(i) {
    if (heroBusy) return; // ignore rapid clicks during fade
    heroBusy = true;
    setActive(i);
    setTimeout(() => {
      heroBusy = false;
    }, HERO_FADE + 120);
  }

  function startAuto() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => goSlide(heroIdx + 1), HERO_DWELL);
  }

  dots.forEach((d) =>
    d.addEventListener("click", () => {
      goSlide(parseInt(d.dataset.slide, 10));
      startAuto();
    }),
  );

  setActive(0);
  startAuto();

  /* =====================================================================
     4. ROOMS — FILTER + DETAIL MODAL
     (Cards are rendered statically in the HTML; JS wires up interactions.)
     ===================================================================== */
  const grid = $("#roomGrid");
  const modal = $("#roomModal");

  const filterBtns = $$(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const f = btn.dataset.filter;
      $$(".room-card", grid).forEach((card) => {
        card.classList.toggle("hidden", f !== "all" && card.dataset.cat !== f);
      });
    });
  });

  function openModal(id) {
    const r = ROOMS.find((x) => x.id === id);
    if (!r) return;
    // Pull the image from the static card so the embedded data URI is preserved.
    const card = grid
      .querySelector('[data-view="' + id + '"]')
      .closest(".room-card");
    $("#modalImage").src = card.querySelector(".room-media img").src;
    $("#modalImage").alt = r.name;
    $("#modalCategory").textContent = r.cat;
    $("#modalTitle").textContent = r.name;
    $("#modalPrice").innerHTML =
      `${fmtNaira(r.price)} <span>/ night · up to ${r.capacity} guests</span>`;
    $("#modalDesc").textContent = r.long;
    $("#modalAmenities").innerHTML = r.amenities
      .map((a) => `<li><svg><use href="#ic-check"/></svg>${a}</li>`)
      .join("");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const bookBtn = $("#modalBook");
    bookBtn.onclick = () => {
      closeModal();
      scrollToBooking(r.id);
    };
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  $$("[data-close-modal]").forEach((el) =>
    el.addEventListener("click", closeModal),
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeLightbox();
    }
  });

  grid.addEventListener("click", (e) => {
    const view = e.target.closest("[data-view]");
    const book = e.target.closest("[data-book]");
    if (view) openModal(view.dataset.view);
    if (book) scrollToBooking(book.dataset.book);
  });

  // Populate booking suite select
  const roomSelect = $("#bfRoom");
  roomSelect.innerHTML = ROOMS.map(
    (r) =>
      `<option value="${r.id}">${r.name} — ${fmtNaira(r.price)}/night</option>`,
  ).join("");

  function scrollToBooking(roomId) {
    if (roomId) roomSelect.value = roomId;
    const bf = $("#booking");
    window.scrollTo({
      top:
        bf.getBoundingClientRect().top + window.scrollY - header.offsetHeight,
      behavior: "smooth",
    });
    setTimeout(() => {
      if (roomId) {
        const row = roomSelect.closest(".bf-field");
        row.classList.add("flash");
        setTimeout(() => row.classList.remove("flash"), 1200);
      }
    }, 700);
  }

  /* =====================================================================
     5. BOOKING ENGINE — DATES + SUMMARY + WHATSAPP/EMAIL
     ===================================================================== */
  const quickBar = $("#quickBar");
  const qbIn = $("#qbIn"),
    qbOut = $("#qbOut");
  const bfIn = $("#bfIn"),
    bfOut = $("#bfOut");
  const qbGuests = $("#qbGuests"),
    bfGuests = $("#bfGuests");

  const setMin = (inp, val) => {
    inp.min = val;
    if (inp.value && inp.value < val) inp.value = val;
  };

  function initDates() {
    const today = todayStr();
    const tomorrow = clampDateStr(new Date(Date.now() + 86400000));
    [qbIn, bfIn].forEach((i) => {
      i.min = today;
      i.value = today;
    });
    [qbOut, bfOut].forEach((o) => {
      o.min = tomorrow;
      o.value = tomorrow;
    });
  }
  initDates();

  // Keep check-out after check-in
  [qbIn, bfIn].forEach((inp) =>
    inp.addEventListener("change", () => {
      const paired = inp === qbIn ? qbOut : bfOut;
      const min = clampDateStr(
        new Date(new Date(inp.value + "T00:00:00").getTime() + 86400000),
      );
      setMin(paired, min);
      if (!paired.value || paired.value < min) paired.value = min;
    }),
  );

  function nightsBetween(a, b) {
    const diff = new Date(b + "T00:00:00") - new Date(a + "T00:00:00");
    return Math.round(diff / 86400000);
  }

  function currentRoom() {
    return ROOMS.find((r) => r.id === roomSelect.value) || ROOMS[0];
  }

  function updateSummary() {
    const nights = Math.max(nightsBetween(bfIn.value, bfOut.value), 0);
    const room = currentRoom();
    $("#bfNights").textContent =
      nights === 0 ? "Select dates" : `${nights} night${nights > 1 ? "s" : ""}`;
    $("#bfTotal").textContent =
      nights === 0 ? "—" : fmtNaira(room.price * nights);
  }
  [bfIn, bfOut, roomSelect].forEach((el) =>
    el.addEventListener("change", updateSummary),
  );

  function setInvalid(input, bad) {
    const field = input.closest(".bf-field");
    field.classList.toggle("invalid", bad);
    return !bad;
  }
  function validEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  function validateBooking() {
    let ok = true;
    ok = setInvalid($("#bfName"), !$("#bfName").value.trim()) && ok;
    const phone = $("#bfPhone").value.trim();
    ok = setInvalid($("#bfPhone"), !/^\+?[0-9 ()-]{7,17}$/.test(phone)) && ok;
    ok = setInvalid($("#bfIn"), !$("#bfIn").value) && ok;
    const nights = nightsBetween(bfIn.value, bfOut.value);
    ok = setInvalid($("#bfOut"), !(nights > 0)) && ok;
    return ok;
  }

  function summaryMessage() {
    const name = $("#bfName").value.trim();
    const phone = $("#bfPhone").value.trim();
    const room = currentRoom();
    const nights = nightsBetween(bfIn.value, bfOut.value);
    const guests = bfGuests.value;
    const note = $("#bfNote").value.trim();
    const lines = [
      "*New Reservation Request — Agora Springs Hotel*",
      "",
      "👤 *Name:* " + name,
      "📞 *Phone:* " + phone,
      "🛏 *Suite:* " + room.name + " (" + room.cat + ")",
      "📅 *Check-in:* " + bfIn.value,
      "📅 *Check-out:* " + bfOut.value,
      "🌙 *Nights:* " + nights,
      "👥 *Guests:* " + guests,
      "💰 *Estimated Total:* " + fmtNaira(room.price * nights),
      note ? "\n📝 *Note:* " + note : "",
    ];
    return lines.filter(Boolean).join("\n");
  }

  function emailHref() {
    const name = $("#bfName").value.trim();
    const room = currentRoom();
    const nights = nightsBetween(bfIn.value, bfOut.value);
    const subject = encodeURIComponent("Reservation Request — " + room.name);
    const body = encodeURIComponent(summaryMessage().replace(/\*/g, ""));
    return `mailto:reservations@agorasprings.com?subject=${subject}&body=${body}`;
  }

  const bfEmailBtn = $("#bfEmailBtn");
  function sendViaEmail() {
    if (!validateBooking()) return;
    window.location.href = emailHref();
    showFormMsg("Opening your email app to finalise your reservation…", true);
  }
  bfEmailBtn.addEventListener("click", sendViaEmail);

  $("#bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateBooking()) return;
    const url =
      "https://wa.me/" +
      PHONE +
      "?text=" +
      encodeURIComponent(summaryMessage());
    window.open(url, "_blank", "noopener");
    showFormMsg(
      "Opening WhatsApp to confirm your reservation — see you soon!",
      true,
    );
  });

  function showFormMsg(msg, success) {
    let p = $(".bf-foot");
    p.style.display = "block";
    p.style.color = success ? "#1e8449" : "#c0392b";
    p.innerHTML = msg;
  }

  // Quick bar → prepopulate booking form & scroll
  quickBar.addEventListener("submit", (e) => {
    e.preventDefault();
    bfIn.value = qbIn.value || bfIn.value;
    bfOut.value = qbOut.value || bfOut.value;
    bfGuests.value = qbGuests.value;
    updateSummary();
    scrollToBooking();
  });

  /* =====================================================================
     6. TESTIMONIAL SLIDER
     (Slides are rendered statically in the HTML; JS animates the track.)
     ===================================================================== */
  const track = $("#testiTrack");
  const dotsWrap = $("#testiDots");
  const tSlides = $$(".testi-slide", track);
  let tIdx = 0,
    tTimer;

  function goT(i) {
    tIdx = (i + tSlides.length) % tSlides.length;
    track.style.transform = `translateX(-${tIdx * 100}%)`;
    $$(".testi-dot", dotsWrap).forEach((d, idx) =>
      d.classList.toggle("active", idx === tIdx),
    );
  }
  dotsWrap.addEventListener("click", (e) => {
    const d = e.target.closest(".testi-dot");
    if (!d) return;
    goT(parseInt(d.dataset.ti, 10));
    restartT();
  });
  $("#testiPrev").addEventListener("click", () => {
    goT(tIdx - 1);
    restartT();
  });
  $("#testiNext").addEventListener("click", () => {
    goT(tIdx + 1);
    restartT();
  });
  function restartT() {
    clearInterval(tTimer);
    tTimer = setInterval(() => goT(tIdx + 1), 7000);
  }
  goT(0);
  restartT();

  /* =====================================================================
     7. GALLERY + LIGHTBOX
     (Gallery tiles are rendered statically in the HTML.)
     ===================================================================== */
  const gGrid = $("#galleryGrid");
  const lightbox = $("#lightbox");
  const gItems = $$(".gallery-item", gGrid);
  let lbIdx = 0;

  function showLb(i) {
    lbIdx = (i + gItems.length) % gItems.length;
    $("#lbImage").src = gItems[lbIdx].querySelector("img").src;
    $("#lbImage").alt = gItems[lbIdx].querySelector("img").alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }
  gGrid.addEventListener("click", (e) => {
    const it = e.target.closest(".gallery-item");
    if (!it) return;
    showLb(parseInt(it.dataset.lb, 10));
  });
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", () => showLb(lbIdx - 1));
  $("#lbNext").addEventListener("click", () => showLb(lbIdx + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* =====================================================================
     8. FAQ ACCORDION (single open)
     ===================================================================== */
  $$(".faq-item").forEach((item) => {
    const q = $(".faq-q", item);
    const a = $(".faq-a", item);
    q.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      $$(".faq-item").forEach((other) => {
        other.classList.remove("open");
        $(".faq-q", other).setAttribute("aria-expanded", "false");
        $(".faq-a", other).style.maxHeight = "0px";
      });
      if (!isOpen) {
        item.classList.add("open");
        q.setAttribute("aria-expanded", "true");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });

  /* =====================================================================
     9. INQUIRY FORM
     ===================================================================== */
  const iqForm = $("#inquiryForm");
  const iqStatus = $("#iqStatus");
  iqForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    ok = setInvalid($("#iqName"), !$("#iqName").value.trim()) && ok;
    const em = $("#iqEmail").value.trim();
    ok = setInvalid($("#iqEmail"), !validEmail(em)) && ok;
    ok = setInvalid($("#iqMsg"), !$("#iqMsg").value.trim()) && ok;
    if (!ok) {
      iqStatus.textContent = "Please complete the highlighted fields.";
      iqStatus.className = "bf-foot error";
      return;
    }
    iqStatus.textContent =
      "Thank you! Your enquiry has been received — we'll be in touch shortly.";
    iqStatus.className = "bf-foot success";
    iqForm.reset();
  });

  /* =====================================================================
     10. COUNT-UP STATS
     ===================================================================== */
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const dur = 1600,
      start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const statObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          animateCount(en.target);
          statObs.unobserve(en.target);
        }
      });
    },
    { threshold: 0.5 },
  );
  $$(".stat-num").forEach((el) => statObs.observe(el));

  /* =====================================================================
     FOOTER YEAR
     ===================================================================== */
  $("#year").textContent = new Date().getFullYear();
})();
