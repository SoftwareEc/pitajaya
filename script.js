// script.js
(function () {
  // Mobile nav
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".navToggle");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("nav--open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    // Close menu when clicking a link (mobile)
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("nav--open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Form handling (demo: no backend)
  const form = document.getElementById("leadForm");
  const status = document.getElementById("formStatus");

  function setStatus(type, msg) {
    if (!status) return;
    status.className = "form__status " + (type === "ok" ? "status--ok" : "status--err");
    status.textContent = msg;
  }

  function isBusinessEmail(email) {
    // Simple heuristic: avoid common free email domains
    const free = new Set([
      "gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "live.com",
      "aol.com", "icloud.com", "proton.me", "protonmail.com"
    ]);
    const parts = String(email).toLowerCase().split("@");
    if (parts.length !== 2) return false;
    return !free.has(parts[1]);
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = new FormData(form);
      const payload = Object.fromEntries(data.entries());

      // Basic validation
      const requiredFields = ["company", "contactPerson", "email", "volume", "market"];
      const missing = requiredFields.filter((k) => !String(payload[k] || "").trim());

      if (missing.length) {
        setStatus("err", "Please complete all required fields before submitting.");
        return;
      }

      const email = String(payload.email).trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        setStatus("err", "Please enter a valid business email address.");
        return;
      }

      // Optional business email nudge (non-blocking)
      if (!isBusinessEmail(email)) {
        setStatus("err", "Please use a business email address (company domain) for wholesale enquiries.");
        return;
      }

      // Demo success (replace with real endpoint)
      // Example:
      // fetch("https://your-api.com/leads", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) })
      //   .then(...)
      //   .catch(...)

      setStatus("ok", "Thank you. Your enquiry has been received. We will respond with wholesale details.");
      form.reset();

      // Keep Canada default after reset
      const country = document.getElementById("country");
      if (country) country.value = "Canada";
    });
  }
})();
