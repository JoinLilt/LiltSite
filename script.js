const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const spotlightButtons = document.querySelectorAll("[data-spotlight]");
const spotlightPanels = document.querySelectorAll("[data-panel]");
const revealNodes = document.querySelectorAll(".reveal");
const internalLinks = document.querySelectorAll('a[href^="#"]');

document.body.classList.add("motion-ready");

if (navToggle && header) {
  navToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (!header || !header.classList.contains("nav-open")) {
      return;
    }

    header.classList.remove("nav-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const scrollToSection = (hash, pushState = true) => {
  if (!hash || hash === "#") {
    return;
  }

  const target = document.querySelector(hash);
  if (!(target instanceof HTMLElement)) {
    return;
  }

  const headerHeight = header?.offsetHeight ?? 0;
  const top = window.scrollY + target.getBoundingClientRect().top - headerHeight - 8;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: "smooth",
  });

  if (pushState) {
    window.history.replaceState(null, "", hash);
  }
};

internalLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") {
      return;
    }

    event.preventDefault();
    scrollToSection(href);
  });
});

spotlightButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.getAttribute("data-spotlight");

    spotlightButtons.forEach((candidate) => {
      candidate.classList.toggle("is-active", candidate === button);
    });

    spotlightPanels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.getAttribute("data-panel") === target);
    });
  });
});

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
    {
      threshold: 0.16,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}

window.addEventListener("load", () => {
  if (window.location.hash) {
    window.setTimeout(() => {
      scrollToSection(window.location.hash, false);
    }, 120);
  }
});
