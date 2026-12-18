(() => {
  document.documentElement.classList.add("js-ready");

  const WHATSAPP_NUMBER = "918089032178";

  const MOVE_PROFILES = {
    "1bhk": {
      label: "1 BHK Home / Flat",
      min: 3500,
      max: 5500,
      crew: "2–3 Uniformed Movers",
      scope: "Door-to-Door Complete",
      time: "2–4 Hours (Local)"
    },
    "2bhk": {
      label: "2 BHK Home / Flat",
      min: 4500,
      max: 7500,
      crew: "3–4 Uniformed Movers",
      scope: "Door-to-Door Complete",
      time: "3–5 Hours (Local)"
    },
    "3bhk": {
      label: "3+ BHK / Independent Villa",
      min: 7500,
      max: 12500,
      crew: "4–6 Uniformed Movers",
      scope: "Full Villa Relocation",
      time: "5–8 Hours (Local)"
    },
    "shop": {
      label: "Shop / Office Relocation",
      min: 5000,
      max: 11000,
      crew: "3–5 Uniformed Movers",
      scope: "Commercial Shifting",
      time: "3–6 Hours (24/7 Slot)"
    },
    "manpower": {
      label: "Manpower Only (Loading / Unloading)",
      min: 1800,
      max: 3500,
      crew: "2–4 Uniformed Specialists",
      scope: "On-Site Manpower Only",
      time: "2–4 Hours"
    },
    "mini": {
      label: "Mini Load / Few Items",
      min: 1800,
      max: 3800,
      crew: "2 Uniformed Movers",
      scope: "Express Small Move",
      time: "1.5–3 Hours (Local)"
    }
  };

  const ROUTE_SURCHARGE = {
    local: { label: "Kozhikode City (Local)", addMin: 0, addMax: 0, timeline: null },
    kerala: { label: "Across Kerala (Kochi / Thrissur / TVM / Kannur)", addMin: 4500, addMax: 9500, timeline: "Same-Day / Overnight" },
    karnataka: { label: "Karnataka (Bengaluru / Mysuru / Mangaluru)", addMin: 9500, addMax: 16500, timeline: "1–2 Days Direct" },
    tamilnadu: { label: "Tamil Nadu (Chennai / Coimbatore / Madurai)", addMin: 9000, addMax: 16000, timeline: "1–2 Days Direct" },
    hyderabad: { label: "Telangana & AP (Hyderabad / Vijayawada)", addMin: 16000, addMax: 26000, timeline: "2–3 Days Direct" }
  };

  const FLOOR_ADDON = {
    ground: { label: "Ground Floor / Lift Available", addMin: 0, addMax: 0 },
    low: { label: "1st–2nd Floor (Stairs Only)", addMin: 500, addMax: 1000 },
    high: { label: "3rd+ Floor (Stairs Only)", addMin: 1200, addMax: 2200 }
  };

  const PACKING_TIERS = {
    standard: {
      label: "Standard Safe Packing (Wrap & Boxes)",
      materials: "Cartons, Stretch Film & Tape",
      factor: 1
    },
    premium: {
      label: "5-Layer Foam & Bubble Wrap",
      materials: "Bubble Wrap, Foam, Cartons & Film",
      factor: 1.22
    },
    labor: {
      label: "Pre-Packed (Moving Only)",
      materials: "Customer Pre-Packed",
      factor: 0.82
    }
  };

  const formatINR = (num) =>
    "₹" + (Math.round(num / 100) * 100).toLocaleString("en-IN");

  const header = document.getElementById("siteHeader");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  const moveTypeEl = document.getElementById("moveType");
  const routeTypeEl = document.getElementById("routeType");
  const pickupAreaEl = document.getElementById("pickupArea");
  const dropAreaEl = document.getElementById("dropArea");
  const floorAccessEl = document.getElementById("floorAccess");
  const packingTierEl = document.getElementById("packingTier");
  const moveDateEl = document.getElementById("moveDate");
  const customerNameEl = document.getElementById("customerName");
  const customerPhoneEl = document.getElementById("customerPhone");

  const estimateRangeEl = document.getElementById("estimateRange");
  const specCrewEl = document.getElementById("specCrew");
  const specPackingEl = document.getElementById("specPacking");
  const specScopeEl = document.getElementById("specScope");
  const specTimeEl = document.getElementById("specTime");
  const quoteForm = document.getElementById("quoteForm");
  const formFeedback = document.getElementById("formFeedback");
  const copyQuoteBtn = document.getElementById("copyQuoteBtn");

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  });

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  if (moveDateEl) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    moveDateEl.value = tomorrow.toISOString().split("T")[0];
  }

  const yearNow = document.getElementById("yearNow");
  if (yearNow) {
    yearNow.textContent = String(new Date().getFullYear());
  }

  function setMoveType(value) {
    if (!MOVE_PROFILES[value]) return;
    moveTypeEl.value = value;
    document.querySelectorAll("#moveTypeCards .opt-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.value === value);
    });
    computeEstimate();
  }

  function bindSegmentedGroup(groupId, inputEl) {
    const group = document.getElementById(groupId);
    if (!group) return;
    group.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        inputEl.value = btn.dataset.value;
        group.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        computeEstimate();
      });
    });
  }

  document.querySelectorAll("#moveTypeCards .opt-card").forEach((card) => {
    card.addEventListener("click", () => setMoveType(card.dataset.value));
  });

  bindSegmentedGroup("floorAccessGroup", floorAccessEl);
  bindSegmentedGroup("packingTierGroup", packingTierEl);

  if (routeTypeEl) {
    routeTypeEl.addEventListener("change", computeEstimate);
  }

  document.querySelectorAll("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-select-service");
      setMoveType(target);
      document.getElementById("quote").scrollIntoView({ behavior: "smooth" });
    });
  });

  function computeEstimate() {
    const move = MOVE_PROFILES[moveTypeEl.value] || MOVE_PROFILES["2bhk"];
    const route = ROUTE_SURCHARGE[routeTypeEl.value] || ROUTE_SURCHARGE.local;
    const floor = FLOOR_ADDON[floorAccessEl.value] || FLOOR_ADDON.ground;
    const pack = PACKING_TIERS[packingTierEl.value] || PACKING_TIERS.standard;

    const isManpowerOnly = moveTypeEl.value === "manpower";
    const routeMin = isManpowerOnly ? 0 : route.addMin;
    const routeMax = isManpowerOnly ? 0 : route.addMax;

    const low = (move.min + routeMin + floor.addMin) * pack.factor;
    const high = (move.max + routeMax + floor.addMax) * pack.factor;

    const formattedRange = `${formatINR(low)} – ${formatINR(high)}`;

    estimateRangeEl.textContent = formattedRange;
    specCrewEl.textContent = move.crew;
    specPackingEl.textContent = isManpowerOnly ? "Crew Support Only" : pack.materials;
    specScopeEl.textContent = isManpowerOnly ? move.scope : route.label.split("(")[0].trim();
    specTimeEl.textContent = !isManpowerOnly && route.timeline ? route.timeline : move.time;

    return { move, route, floor, pack, formattedRange };
  }

  function buildWhatsAppMessage() {
    const { move, route, floor, pack, formattedRange } = computeEstimate();
    const pickup = pickupAreaEl.value.trim() || "Kozhikode";
    const drop = dropAreaEl.value.trim() || "To be confirmed";
    const dateVal = moveDateEl.value || "Flexible";
    const name = customerNameEl.value.trim() || "Customer";
    const phone = customerPhoneEl.value.trim() || "Not shared";

    return [
      "Hello Easy Load Packers & Movers,",
      "I would like to request a moving quote:",
      `• Service: ${move.label}`,
      `• Corridor: ${route.label}`,
      `• Pickup: ${pickup}`,
      `• Drop: ${drop}`,
      `• Floor/Lift: ${floor.label}`,
      `• Packing: ${pack.label}`,
      `• Preferred Date: ${dateVal}`,
      `• Indicative Estimate: ${formattedRange}`,
      `• Name: ${name}`,
      `• Contact: ${phone}`
    ].join("\n");
  }

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const message = buildWhatsAppMessage();
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      formFeedback.textContent = "Opening WhatsApp with your Easy Load quote details...";
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  if (copyQuoteBtn) {
    copyQuoteBtn.addEventListener("click", async () => {
      const text = buildWhatsAppMessage();
      try {
        await navigator.clipboard.writeText(text);
        copyQuoteBtn.textContent = "Copied! Ready to Paste";
        setTimeout(() => {
          copyQuoteBtn.textContent = "Copy Quote Summary";
        }, 2200);
      } catch {
        formFeedback.textContent = "Use 'Send Custom Quote via WhatsApp' to send directly.";
      }
    });
  }

  document.querySelectorAll(".corridor-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      document.querySelectorAll(".corridor-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".corridor-panel").forEach((panel) => {
        const show = panel.id === `panel-${target}`;
        panel.hidden = !show;
        panel.classList.toggle("active", show);
      });
    });
  });

  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  computeEstimate();
})();
