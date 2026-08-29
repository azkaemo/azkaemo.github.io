// Azka Emo — Portfolio · shared behavior

document.addEventListener("DOMContentLoaded", function () {
  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
  }

  // On mobile, tapping a nav item with a dropdown opens the submenu
  // instead of navigating immediately (first tap opens, second tap follows link)
  document.querySelectorAll(".nav-item").forEach(function (item) {
    var link = item.querySelector(".nav-link");
    var dropdown = item.querySelector(".dropdown");
    if (!link || !dropdown) return;
    link.addEventListener("click", function (e) {
      if (window.innerWidth <= 860) {
        if (!item.classList.contains("open")) {
          e.preventDefault();
          document.querySelectorAll(".nav-item.open").forEach(function (o) {
            if (o !== item) o.classList.remove("open");
          });
          item.classList.add("open");
        }
      }
    });
  });

  // Close mobile menu after choosing a leaf link
  document.querySelectorAll(".nav-links a:not(.nav-link)").forEach(function (a) {
    a.addEventListener("click", function () {
      links && links.classList.remove("open");
    });
  });

  // Modal / popup (experience & project detail views)
  function openModal(id) {
    var overlay = document.getElementById(id);
    if (!overlay) return;
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }
  function closeModal(overlay) {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-open-modal]").forEach(function (el) {
    el.addEventListener("click", function () {
      openModal(el.getAttribute("data-open-modal"));
    });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(el.getAttribute("data-open-modal"));
      }
    });
  });
  document.querySelectorAll(".modal-overlay").forEach(function (overlay) {
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeModal(overlay);
    });
    var closeBtn = overlay.querySelector(".modal-close");
    if (closeBtn) closeBtn.addEventListener("click", function () { closeModal(overlay); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.active").forEach(closeModal);
    }
  });

  // Subtle scroll parallax on the hero ID badge (index page only)
  var badgeWrap = document.querySelector(".badge-parallax");
  if (badgeWrap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          var y = window.scrollY;
          badgeWrap.style.transform = "translateY(" + Math.min(y * 0.12, 60) + "px)";
          badgeWrap.style.opacity = String(Math.max(1 - y / 500, 0.35));
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // Scroll reveal
  var animated = document.querySelectorAll(".animate");
  if ("IntersectionObserver" in window && animated.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    animated.forEach(function (el) {
      io.observe(el);
    });
  } else {
    animated.forEach(function (el) {
      el.classList.add("in");
    });
  }
});
