/**
 * ===================================================================
 * AARA – BEAUTY STUDIO
 * Premium Salon & Doorstep Home Beauty Services
 * Interactive Scripts & Logic
 * ===================================================================
 */

// ===================================================================
// 1. OWNER CONFIGURATION (EDIT YOUR REAL BUSINESS DETAILS HERE)
// ===================================================================
// Updating the values below automatically updates your phone links,
// WhatsApp booking target, salon address, and opening hours across the site.
const OWNER_CONFIG = {
  studioName: "AARA – Beauty Studio",
  tagline: "Luxury Doorstep Home Beauty Services – Coimbatore",

  // 1. OWNER WHATSAPP NUMBER (Country code + 10-digit number, NO '+' or spaces)
  whatsappNumber: "919952684523",

  // 2. OWNER PHONE NUMBER (Shown on buttons and Contact section)
  phoneDisplay: "+91 99526 84523",

  // 3. OWNER EMAIL ADDRESS (Optional — replace if needed)
  email: "concierge@aarabeauty.com",

  // 4. SERVICE BASE / LOCATION (Coimbatore)
  salonAddress: "Coimbatore (Serving Villankurichi, Peelamedu, Gandhipuram & nearby areas)",

  // 5. HOME SERVICE COVERAGE SUMMARY
  serviceAreas:
    "Coimbatore: Villankurichi, Cheran Ma Nagar, Nehru Nagar, Peelamedu, Chitra, Hopes, Kovilpalayam, Keeranatham, Ganapathy & Gandhipuram",

  // 6. OPENING HOURS
  openingHoursMonSat: "07:00 AM – 06:00 PM",
  openingHoursSunday: "07:00 AM – 06:00 PM"
};

// Backwards-compatible alias
const STUDIO_CONFIG = OWNER_CONFIG;

// ===================================================================
// 2. INITIALIZATION
// ===================================================================
document.addEventListener("DOMContentLoaded", () => {
  applyOwnerConfig();
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initActiveNavOnScroll();
  initServiceFilters();
  initServiceSearch();
  initMultiServiceSelector();
  initDateConstraints();
  initGalleryLightbox();
  initScrollReveal();
});

// ===================================================================
// 3. APPLY OWNER CONFIG TO PAGE PLACEHOLDERS
// ===================================================================
function applyOwnerConfig() {
  const cleanTel = OWNER_CONFIG.phoneDisplay.replace(/[^\d+]/g, "");

  document.querySelectorAll('[data-owner="phoneDisplay"]').forEach((el) => {
    el.textContent = OWNER_CONFIG.phoneDisplay;
  });

  document.querySelectorAll('[data-owner-href="tel"]').forEach((el) => {
    el.setAttribute("href", `tel:${cleanTel}`);
  });

  document.querySelectorAll('[data-owner="email"]').forEach((el) => {
    el.textContent = OWNER_CONFIG.email;
    if (el.tagName === "A") {
      el.setAttribute("href", `mailto:${OWNER_CONFIG.email}`);
    }
  });

  document.querySelectorAll('[data-owner="salonAddress"]').forEach((el) => {
    el.textContent = OWNER_CONFIG.salonAddress;
  });

  document.querySelectorAll('[data-owner="hoursMonSat"]').forEach((el) => {
    el.textContent = OWNER_CONFIG.openingHoursMonSat;
  });

  document.querySelectorAll('[data-owner="hoursSunday"]').forEach((el) => {
    el.textContent = OWNER_CONFIG.openingHoursSunday;
  });

  const floatingWaLink = document.getElementById("floatingWhatsappLink");
  if (floatingWaLink) {
    const quickMsg = encodeURIComponent(
      `Hello ${OWNER_CONFIG.studioName}! I would like to book an appointment.`
    );
    floatingWaLink.setAttribute(
      "href",
      `https://wa.me/${OWNER_CONFIG.whatsappNumber}?text=${quickMsg}`
    );
  }
}

// ===================================================================
// 4. NAVBAR SCROLL EFFECT
// ===================================================================
function initNavbar() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
}

// ===================================================================
// 5. MOBILE NAVIGATION DRAWER
// ===================================================================
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-cta");

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    toggleBtn.classList.toggle("active", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      toggleBtn.classList.remove("active");
      navMenu.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (
      navMenu.classList.contains("open") &&
      !navMenu.contains(e.target) &&
      !toggleBtn.contains(e.target)
    ) {
      toggleBtn.classList.remove("active");
      navMenu.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}

// ===================================================================
// 6. SMOOTH SCROLL FOR ANCHOR LINKS
// ===================================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = document.getElementById("navbar")?.offsetHeight || 72;
        const targetPosition = target.offsetTop - navHeight - 8;
        window.scrollTo({
          top: Math.max(0, targetPosition),
          behavior: "smooth"
        });
      }
    });
  });
}

// ===================================================================
// 7. ACTIVE NAV LINK ON SCROLL
// ===================================================================
function initActiveNavOnScroll() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const highlightNav = () => {
    const scrollY = window.pageYOffset + 150;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  };

  window.addEventListener("scroll", highlightNav, { passive: true });
}

// ===================================================================
// 8. SERVICES CATEGORY FILTER TABS
// ===================================================================
function initServiceFilters() {
  const filterTabs = document.querySelectorAll(".filter-tab");
  const serviceCards = document.querySelectorAll(".service-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      resetSearchInputsOnly();
      const category = tab.getAttribute("data-category");
      filterCardsByCategory(category, serviceCards);
    });
  });
}

function resetSearchInputsOnly() {
  const searchInput = document.getElementById("serviceSearchInput");
  const resultsInfo = document.getElementById("searchResultsInfo");
  const emptyState = document.getElementById("noServicesFound");

  if (searchInput) searchInput.value = "";
  if (resultsInfo) resultsInfo.textContent = "";
  if (emptyState) emptyState.style.display = "none";

  // Ensure every service row inside cards is visible again
  document.querySelectorAll(".item-row").forEach((row) => {
    row.style.display = "flex";
  });
}

function filterCardsByCategory(category, cards) {
  cards.forEach((card) => {
    if (card._hideTimer) {
      clearTimeout(card._hideTimer);
      card._hideTimer = null;
    }

    const cardCategory = card.getAttribute("data-category") || "";
    const categories = cardCategory.split(" ");

    if (category === "all" || categories.includes(category)) {
      card.style.display = "flex";
      requestAnimationFrame(() => {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      });
    } else {
      card.style.opacity = "0";
      card.style.transform = "translateY(16px)";
      card._hideTimer = setTimeout(() => {
        card.style.display = "none";
        card._hideTimer = null;
      }, 250);
    }
  });
}

/**
 * Filter service category programmatically from spotlights or footer
 */
window.filterServiceCategory = function (category) {
  const servicesSection = document.getElementById("services");
  if (servicesSection) {
    const navHeight = document.getElementById("navbar")?.offsetHeight || 72;
    window.scrollTo({
      top: Math.max(0, servicesSection.offsetTop - navHeight - 8),
      behavior: "smooth"
    });
  }

  resetSearchInputsOnly();

  const targetTab = document.querySelector(`.filter-tab[data-category="${category}"]`);
  const filterTabs = document.querySelectorAll(".filter-tab");
  const serviceCards = document.querySelectorAll(".service-card");

  if (targetTab) {
    filterTabs.forEach((t) => t.classList.remove("active"));
    targetTab.classList.add("active");
    filterCardsByCategory(category, serviceCards);
  }
};

// ===================================================================
// 9. LIVE SERVICE SEARCH
// ===================================================================
function initServiceSearch() {
  const searchInput = document.getElementById("serviceSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");

  if (!searchInput) return;

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
      window.resetServiceSearch();
      return;
    }

    // Reset filter tabs to "All Services"
    const filterTabs = document.querySelectorAll(".filter-tab");
    filterTabs.forEach((t) => t.classList.remove("active"));
    const allTab = document.querySelector('.filter-tab[data-category="all"]');
    if (allTab) allTab.classList.add("active");

    const allCards = document.querySelectorAll(".service-card");
    let matchCount = 0;

    allCards.forEach((card) => {
      if (card._hideTimer) {
        clearTimeout(card._hideTimer);
        card._hideTimer = null;
      }

      const cardTitle = card.querySelector(".service-title")?.textContent.toLowerCase() || "";
      const cardMatchesDirectly = cardTitle.includes(query);
      let cardHasVisibleRow = false;

      card.querySelectorAll(".item-row").forEach((row) => {
        const nameEl = row.querySelector(".item-name");
        const priceEl = row.querySelector(".item-price");
        const rowText = ((nameEl ? nameEl.textContent : "") + " " + (priceEl ? priceEl.textContent : "")).toLowerCase();

        if (cardMatchesDirectly || rowText.includes(query)) {
          row.style.display = "flex";
          cardHasVisibleRow = true;
          matchCount++;
        } else {
          row.style.display = "none";
        }
      });

      if (cardHasVisibleRow) {
        card.style.display = "flex";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      } else {
        card.style.display = "none";
      }
    });

    const resultsInfo = document.getElementById("searchResultsInfo");
    const emptyState = document.getElementById("noServicesFound");

    if (resultsInfo) {
      if (matchCount > 0) {
        resultsInfo.textContent = `${matchCount} service${matchCount !== 1 ? "s" : ""} found for "${searchInput.value.trim()}"`;
        resultsInfo.style.color = "";
      } else {
        resultsInfo.textContent = "";
      }
    }

    if (emptyState) {
      emptyState.style.display = matchCount === 0 ? "block" : "none";
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      window.resetServiceSearch();
      searchInput.focus();
    });
  }
}

window.resetServiceSearch = function () {
  resetSearchInputsOnly();

  document.querySelectorAll(".service-card").forEach((card) => {
    if (card._hideTimer) {
      clearTimeout(card._hideTimer);
      card._hideTimer = null;
    }
    card.style.display = "flex";
    card.style.opacity = "1";
    card.style.transform = "translateY(0)";
  });
};

// ===================================================================
// 10. MULTI-SERVICE SELECTION (MENU BUTTONS + DROPDOWN + CHIPS + TRAY)
// ===================================================================
let selectedServices = [];
let isBookingSectionInView = false;

function initMultiServiceSelector() {
  const select = document.getElementById("custService");

  // Auto-add whenever customer picks a treatment from the dropdown
  if (select) {
    select.addEventListener("change", () => {
      if (select.value) {
        addSelectedService(select.value);
        select.value = "";
      }
    });
  }

  // Wire all itemized "Book" buttons as multi-select toggles
  document.querySelectorAll(".item-book-btn").forEach((btn) => {
    const rawOnclick = btn.getAttribute("onclick") || "";
    const match = rawOnclick.match(/selectServiceForBooking\('([^']+)'\)/);
    if (match && match[1]) {
      const serviceName = match[1];
      btn.dataset.service = serviceName;
      btn.setAttribute("type", "button");
      btn.removeAttribute("onclick");
      btn.addEventListener("click", () => {
        toggleSelectedService(serviceName);
      });
    }
  });

  // Wire card footer "Book ..." buttons to add and scroll straight to form
  document.querySelectorAll(".service-book-btn").forEach((btn) => {
    const rawOnclick = btn.getAttribute("onclick") || "";
    const match = rawOnclick.match(/selectServiceForBooking\('([^']+)'\)/);
    if (match && match[1]) {
      const serviceName = match[1];
      btn.dataset.service = serviceName;
      btn.setAttribute("type", "button");
      btn.removeAttribute("onclick");
      btn.addEventListener("click", () => {
        addSelectedService(serviceName);
        window.scrollToBookingForm();
      });
    }
  });

  // Hide floating tray while user is actively viewing the booking section
  const bookingSection = document.getElementById("book");
  if (bookingSection && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isBookingSectionInView = entry.isIntersecting;
          updateFloatingCartTrayVisibility();
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(bookingSection);
  }

  renderSelectedServices();
}

function parseServicePrice(serviceName) {
  const match = String(serviceName).match(/₹\s*([\d,]+)/);
  if (!match) return 0;
  return parseInt(match[1].replace(/,/g, ""), 10) || 0;
}

function formatInr(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

function calculateSelectedTotal() {
  return selectedServices.reduce((sum, item) => sum + parseServicePrice(item), 0);
}

function addSelectedService(serviceName) {
  if (!serviceName) return;
  if (!selectedServices.includes(serviceName)) {
    selectedServices.push(serviceName);
  }
  renderSelectedServices();
}

function toggleSelectedService(serviceName) {
  if (!serviceName) return;
  const idx = selectedServices.indexOf(serviceName);
  if (idx === -1) {
    selectedServices.push(serviceName);
  } else {
    selectedServices.splice(idx, 1);
  }
  renderSelectedServices();
}

window.addDropdownService = function () {
  const select = document.getElementById("custService");
  if (!select) return;
  if (!select.value) {
    showFormError("Please choose a treatment from the dropdown first.");
    select.focus();
    return;
  }
  addSelectedService(select.value);
  select.value = "";
};

window.removeSelectedService = function (index) {
  if (index >= 0 && index < selectedServices.length) {
    selectedServices.splice(index, 1);
    renderSelectedServices();
  }
};

window.clearSelectedServices = function () {
  selectedServices = [];
  renderSelectedServices();
};

window.scrollToBookingForm = function () {
  const bookingSection = document.getElementById("book");
  if (bookingSection) {
    const navHeight = document.getElementById("navbar")?.offsetHeight || 72;
    window.scrollTo({
      top: Math.max(0, bookingSection.offsetTop - navHeight - 8),
      behavior: "smooth"
    });
  }

  setTimeout(() => {
    const nameInput = document.getElementById("custName");
    if (nameInput) nameInput.focus();
  }, 550);
};

window.selectServiceForBooking = function (serviceName) {
  addSelectedService(serviceName);
  window.scrollToBookingForm();
};

function renderSelectedServices() {
  const box = document.getElementById("selectedServicesBox");
  const chipsWrap = document.getElementById("selectedServicesChips");
  const countBadge = document.getElementById("selectedCountBadge");
  const totalEl = document.getElementById("selectedTotalPrice");
  const trayCount = document.getElementById("trayCount");
  const trayTotal = document.getElementById("trayTotal");

  const totalAmount = calculateSelectedTotal();
  const formattedTotal = formatInr(totalAmount);

  if (countBadge) countBadge.textContent = String(selectedServices.length);
  if (totalEl) totalEl.textContent = formattedTotal;
  if (trayCount) trayCount.textContent = String(selectedServices.length);
  if (trayTotal) trayTotal.textContent = formattedTotal;

  if (box && chipsWrap) {
    if (selectedServices.length > 0) {
      box.style.display = "block";
      chipsWrap.innerHTML = selectedServices
        .map(
          (service, idx) => `
          <span class="service-chip">
            <span>${escapeHtml(service)}</span>
            <button type="button" class="chip-remove-btn" onclick="removeSelectedService(${idx})" aria-label="Remove ${escapeHtml(service)}">&times;</button>
          </span>
        `
        )
        .join("");
    } else {
      box.style.display = "none";
      chipsWrap.innerHTML = "";
    }
  }

  // Sync active state on all menu "Book" buttons
  document.querySelectorAll(".item-book-btn[data-service]").forEach((btn) => {
    const isSelected = selectedServices.includes(btn.dataset.service);
    btn.classList.toggle("is-selected", isSelected);
    btn.textContent = isSelected ? "✓ Added" : "Book";
  });

  updateFloatingCartTrayVisibility();
}

function updateFloatingCartTrayVisibility() {
  const tray = document.getElementById("floatingCartTray");
  if (!tray) return;
  const shouldShow = selectedServices.length > 0 && !isBookingSectionInView;
  tray.classList.toggle("visible", shouldShow);
}

// ===================================================================
// 11. DATE CONSTRAINTS (NO PAST DATES)
// ===================================================================
function initDateConstraints() {
  const dateInput = document.getElementById("custDate");
  if (!dateInput) return;

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");

  const minDate = `${yyyy}-${mm}-${dd}`;
  dateInput.setAttribute("min", minDate);
  dateInput.value = minDate;
}

// ===================================================================
// 12. APPOINTMENT FORM & WHATSAPP BOOKING (MULTI-SERVICE HOME SERVICE)
// ===================================================================
let lastGeneratedWhatsappUrl = "";

window.handleAppointmentSubmit = function (event) {
  event.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const area = document.getElementById("custArea").value.trim();
  const select = document.getElementById("custService");
  const date = document.getElementById("custDate").value;
  const time = document.getElementById("custTime").value;
  const notes = document.getElementById("custNotes").value.trim();

  // Include dropdown value if user selected it right before submitting
  if (select && select.value) {
    addSelectedService(select.value);
    select.value = "";
  }

  if (selectedServices.length === 0) {
    showFormError("Please select at least one treatment from the dropdown or service menu.");
    if (select) select.focus();
    return;
  }

  if (!name || !phone || !address || !area || !date || !time) {
    showFormError("Please fill in your name, phone, home address, area, date, and time.");
    return;
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 10) {
    showFormError("Please enter a valid 10-digit phone number.");
    return;
  }

  const dateObj = new Date(date + "T00:00:00");
  const formattedDate = dateObj.toLocaleDateString("en-IN", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric"
  });

  const estimatedTotal = formatInr(calculateSelectedTotal());
  const servicesFormatted = selectedServices
    .map((item, idx) => `   ${idx + 1}. ${item}`)
    .join("\n");

  // Construct structured WhatsApp booking message with all selected services
  let message = `🌸 *AARA – HOME BEAUTY SERVICE BOOKING* 🌸\n\n`;
  message += `👤 *Customer Name:* ${name}\n`;
  message += `📞 *Phone Number:* ${phone}\n`;
  message += `💆‍♀️ *Selected Services (${selectedServices.length}):*\n${servicesFormatted}\n`;
  message += `💰 *Estimated Total:* ${estimatedTotal}\n`;
  message += `📅 *Date:* ${formattedDate}\n`;
  message += `⏰ *Time:* ${time}\n`;
  message += `🏠 *Home Address:* ${address}\n`;
  message += `📍 *Area / Landmark:* ${area}\n`;

  if (notes) {
    message += `📝 *Notes:* ${notes}\n`;
  }

  message += `\n—————————————————\n`;
  message += `Please confirm my home service appointment. Thank you!`;

  const encodedMsg = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${OWNER_CONFIG.whatsappNumber}?text=${encodedMsg}`;
  lastGeneratedWhatsappUrl = whatsappUrl;

  // Open WhatsApp with pre-filled booking message
  window.open(whatsappUrl, "_blank", "noopener");

  // Show visual confirmation summary modal with backup WhatsApp link
  showBookingConfirmationModal({
    name,
    phone,
    address: `${address}, ${area}`,
    services: [...selectedServices],
    total: estimatedTotal,
    date: formattedDate,
    time,
    notes: notes || "None"
  });
};

function showFormError(msg) {
  const existing = document.querySelector(".form-error-toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "form-error-toast";
  toast.setAttribute("role", "alert");
  toast.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> <span>${escapeHtml(msg)}</span>`;
  toast.style.cssText = `
    position: fixed; top: 96px; left: 50%; transform: translateX(-50%);
    background: #A85A65; color: #fff; padding: 14px 26px; border-radius: 12px;
    font-size: 0.9rem; font-weight: 500; z-index: 10000; box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    display: flex; align-items: center; gap: 10px; max-width: 92vw;
    animation: slideDown 0.35s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 4200);
}

function showBookingConfirmationModal(details) {
  const modal = document.getElementById("bookingSuccessModal");
  const summaryBox = document.getElementById("modalSummaryBox");
  const reopenBtn = document.getElementById("modalReopenWhatsappBtn");

  if (!modal || !summaryBox) return;

  const servicesHtml = details.services.map((s) => escapeHtml(s)).join("<br>");

  summaryBox.innerHTML = `
    <div class="summary-row">
      <span class="summary-label">Customer:</span>
      <span class="summary-val">${escapeHtml(details.name)}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Phone:</span>
      <span class="summary-val">${escapeHtml(details.phone)}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Service Type:</span>
      <span class="summary-val">Doorstep Home Service</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Home Address:</span>
      <span class="summary-val">${escapeHtml(details.address)}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Services (${details.services.length}):</span>
      <span class="summary-val" style="text-align: right;">${servicesHtml}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Est. Total:</span>
      <span class="summary-val" style="color: var(--color-gold-hover);">${escapeHtml(details.total)}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Date & Time:</span>
      <span class="summary-val">${escapeHtml(details.date)} (${escapeHtml(details.time)})</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Notes:</span>
      <span class="summary-val">${escapeHtml(details.notes)}</span>
    </div>
  `;

  if (reopenBtn) {
    if (reopenBtn.tagName === "A") {
      reopenBtn.setAttribute("href", lastGeneratedWhatsappUrl);
    } else {
      reopenBtn.onclick = () => {
        if (lastGeneratedWhatsappUrl) {
          window.open(lastGeneratedWhatsappUrl, "_blank", "noopener");
        }
      };
    }
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

window.closeBookingModal = function () {
  const modal = document.getElementById("bookingSuccessModal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
};

// ===================================================================
// 14. GALLERY LIGHTBOX PREVIEW (WITH CAPTION & NAVIGATION)
// ===================================================================
let galleryItems = [];
let currentLightboxIndex = 0;

function initGalleryLightbox() {
  const items = document.querySelectorAll(".gallery-item");
  galleryItems = [];

  items.forEach((item, index) => {
    const imgSrc = item.getAttribute("data-full-img") || item.querySelector("img")?.src || "";
    const caption =
      item.getAttribute("data-caption") ||
      item.querySelector(".gallery-caption")?.textContent ||
      "AARA Gallery";

    galleryItems.push({ imgSrc, caption });

    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", `View ${caption}`);

    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        currentLightboxIndex = index;
        window.openLightbox(imgSrc, caption, index);
      }
    });
  });
}

window.openLightbox = function (imgUrl, caption, index) {
  const modal = document.getElementById("lightboxModal");
  const img = document.getElementById("lightboxImg");
  const captionEl = document.getElementById("lightboxCaption");

  if (typeof index === "number") {
    currentLightboxIndex = index;
  } else {
    const foundIdx = galleryItems.findIndex((item) => item.imgSrc === imgUrl);
    if (foundIdx !== -1) currentLightboxIndex = foundIdx;
  }

  if (modal && img) {
    img.src = imgUrl;
    img.alt = caption || "AARA Gallery Preview";
    if (captionEl) captionEl.textContent = caption || "";
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
};

window.navigateLightbox = function (direction, event) {
  if (event) event.stopPropagation();
  if (!galleryItems.length) return;

  currentLightboxIndex =
    (currentLightboxIndex + direction + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentLightboxIndex];
  window.openLightbox(item.imgSrc, item.caption, currentLightboxIndex);
};

window.closeLightbox = function () {
  const modal = document.getElementById("lightboxModal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
};

document.addEventListener("keydown", (e) => {
  const lightboxModal = document.getElementById("lightboxModal");
  const isLightboxOpen = lightboxModal && lightboxModal.classList.contains("active");

  if (e.key === "Escape") {
    window.closeLightbox();
    window.closeBookingModal();
  } else if (isLightboxOpen && e.key === "ArrowRight") {
    window.navigateLightbox(1);
  } else if (isLightboxOpen && e.key === "ArrowLeft") {
    window.navigateLightbox(-1);
  }
});

// ===================================================================
// 15. SCROLL REVEAL ANIMATIONS
// ===================================================================
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("active"));
  }
}

// ===================================================================
// 16. UTILITY: HTML ESCAPING
// ===================================================================
function escapeHtml(text) {
  if (!text) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
