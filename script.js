(() => {
  document.documentElement.classList.add("js-ready");

  const WHATSAPP_NUMBER = "918089032178";

  const MOVE_PROFILES = {
    "1bhk": "1 BHK Home / Flat",
    "2bhk": "2 BHK Home / Flat",
    "3bhk": "3+ BHK / Independent Villa",
    "shop": "Shop / Office Relocation",
    "manpower": "Manpower Only (Loading / Unloading)",
    "mini": "Mini Load / Few Items"
  };

  const ROUTE_CORRIDORS = {
    local: "Kozhikode City (Local)",
    kerala: "Across Kerala (Kochi / Thrissur / TVM / Kannur)",
    karnataka: "Karnataka (Bengaluru / Mysuru / Mangaluru)",
    tamilnadu: "Tamil Nadu (Chennai / Coimbatore / Madurai)",
    hyderabad: "Telangana & AP (Hyderabad / Vijayawada)"
  };

  const FLOOR_ACCESS = {
    ground: "Ground Floor / Lift Available",
    low: "1st–2nd Floor (Stairs Only)",
    high: "3rd+ Floor (Stairs Only)"
  };

  const PACKING_TIERS = {
    standard: "Standard Safe Packing (Wrap & Boxes)",
    premium: "5-Layer Foam & Bubble Wrap",
    labor: "Pre-Packed (Moving Only)"
  };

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

  const quoteForm = document.getElementById("quoteForm");
  const formFeedback = document.getElementById("formFeedback");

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
  }

  function bindSegmentedGroup(groupId, inputEl) {
    const group = document.getElementById(groupId);
    if (!group) return;
    group.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        inputEl.value = btn.dataset.value;
        group.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  }

  document.querySelectorAll("#moveTypeCards .opt-card").forEach((card) => {
    card.addEventListener("click", () => setMoveType(card.dataset.value));
  });

  bindSegmentedGroup("floorAccessGroup", floorAccessEl);
  bindSegmentedGroup("packingTierGroup", packingTierEl);

  document.querySelectorAll("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-select-service");
      setMoveType(target);
      document.getElementById("quote").scrollIntoView({ behavior: "smooth" });
    });
  });

  function buildWhatsAppMessage() {
    const service = MOVE_PROFILES[moveTypeEl.value] || MOVE_PROFILES["2bhk"];
    const corridor = ROUTE_CORRIDORS[routeTypeEl.value] || ROUTE_CORRIDORS.local;
    const floor = FLOOR_ACCESS[floorAccessEl.value] || FLOOR_ACCESS.ground;
    const packing = PACKING_TIERS[packingTierEl.value] || PACKING_TIERS.standard;

    const pickup = pickupAreaEl.value.trim() || "Kozhikode";
    const drop = dropAreaEl.value.trim() || "To be confirmed";
    const dateVal = moveDateEl.value || "Flexible";
    const name = customerNameEl.value.trim() || "Customer";
    const phone = customerPhoneEl.value.trim() || "Not shared";

    return [
      "Hello Easy Load Packers & Movers,",
      "I would like to request a quote for my move:",
      `• Service: ${service}`,
      `• Corridor: ${corridor}`,
      `• Pickup: ${pickup}`,
      `• Drop: ${drop}`,
      `• Floor/Lift: ${floor}`,
      `• Packing: ${packing}`,
      `• Preferred Date: ${dateVal}`,
      `• Name: ${name}`,
      `• Contact: ${phone}`
    ].join("\n");
  }

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const message = buildWhatsAppMessage();
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      formFeedback.textContent = "Opening WhatsApp with your Easy Load move details...";
      window.open(url, "_blank", "noopener,noreferrer");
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
})();
