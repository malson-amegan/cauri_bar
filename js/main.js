document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".brand-mark").forEach((mark) => {
    mark.textContent = "";
    mark.setAttribute("aria-label", "CAURI");
    const logo = document.createElement("img");
    logo.src = "assets/images/cauri-bar-logo.png";
    logo.alt = "CAURI";
    mark.appendChild(logo);
  });

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  if (header) {
    const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.classList.toggle("open");
      navLinks.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("open");
        navLinks.classList.remove("open");
        document.body.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  const hero = document.querySelector(".hero-media");
  if (hero && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY < window.innerHeight) {
            hero.style.setProperty("--parallax", `${window.scrollY * 0.12}px`);
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const openingStatus = document.querySelector("[data-opening-status]");
  if (openingStatus) {
    const now = new Date();
    const day = now.getDay();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const opens = day === 0 ? 690 : 660;
    const closes = day === 1 ? 1410 : 1440;
    const isOpen = minutes >= opens && minutes < closes;
    openingStatus.textContent = isOpen ? "Ouvert maintenant" : "Fermé actuellement";
    openingStatus.classList.toggle("closed", !isOpen);
  }

  document.querySelectorAll(".menu-tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".menu-tab").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const category = button.dataset.category;
      document.querySelectorAll(".menu-card").forEach((item) => {
        item.classList.toggle("hidden", category !== "all" && item.dataset.category !== category);
      });
    });
  });
});
