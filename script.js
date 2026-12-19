/**
 * Digital Marketing Portfolio — v1.0.1
 * Lightweight vanilla JS: mobile nav, portfolio filter, UTM pass-through,
 * and mailto contact form fallback.
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic copyright year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Portfolio category filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const workCards = document.querySelectorAll(".work-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      workCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // 4. Preserve incoming UTM parameters on outbound WhatsApp/lead links
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get("utm_source");
  if (utmSource) {
    document.querySelectorAll("[data-utm-link]").forEach((el) => {
      try {
        const url = new URL(el.href);
        const existingText = url.searchParams.get("text") || "";
        url.searchParams.set("text", `${existingText} (Ref: ${utmSource})`.trim());
        el.href = url.toString();
      } catch (_) {
        // Ignore malformed URLs during placeholder stage
      }
    });
  }

  // 5. Contact form handler (mailto fallback; swap for Formspree/Web3Forms endpoint in v1.1.0)
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (form && formStatus) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.name.value.trim();
      const business = form.business.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !business || !email || !message) {
        formStatus.textContent = "Please fill in all fields before submitting.";
        return;
      }

      const recipient = "akashtyagi154@gmail.com";
      const subject = encodeURIComponent(`Free Audit Request — ${business}`);
      const body = encodeURIComponent(
        `Name: ${name}\nBusiness: ${business}\nContact: ${email}\n\nDetails & Link:\n${message}\n`
      );

      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      formStatus.textContent = "Opening your email app with the pre-filled audit request.";
      form.reset();
    });
  }
});
