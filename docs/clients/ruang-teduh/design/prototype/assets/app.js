(function () {
  "use strict";

  var root = document.documentElement;
  var storageKey = "ruang-teduh-theme";
  var themeButtons = Array.prototype.slice.call(
    document.querySelectorAll("[data-theme-toggle]")
  );

  function currentTheme() {
    return root.dataset.theme === "dark" ? "dark" : "light";
  }

  function updateThemeButtons(theme) {
    themeButtons.forEach(function (button) {
      var nextIsDark = theme !== "dark";
      var label = nextIsDark
        ? button.getAttribute("data-label-dark")
        : button.getAttribute("data-label-light");
      var ariaLabel = nextIsDark
        ? button.getAttribute("data-aria-dark")
        : button.getAttribute("data-aria-light");

      if (ariaLabel) {
        button.setAttribute("aria-label", ariaLabel);
      }
      Array.prototype.forEach.call(
        button.querySelectorAll("[data-theme-label]"),
        function (span) {
          if (label) {
            span.textContent = label;
          }
        }
      );
    });
  }

  function applyTheme(theme, persist) {
    root.dataset.theme = theme === "dark" ? "dark" : "light";
    if (persist) {
      try {
        window.localStorage.setItem(storageKey, root.dataset.theme);
      } catch (error) {
        /* Local storage can be unavailable; the toggle still works for this page. */
      }
    }
    updateThemeButtons(root.dataset.theme);
  }

  applyTheme(currentTheme(), false);

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  });

  /* Mobile disclosure menu: close on outside click and Escape. */
  var menu = document.querySelector(".mobile-menu");
  if (menu) {
    document.addEventListener("click", function (event) {
      if (menu.open && !menu.contains(event.target)) {
        menu.open = false;
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        var summary = menu.querySelector("summary");
        if (summary) {
          summary.focus();
        }
      }
    });
  }

  /* Subtle scroll reveal. Content stays visible without JavaScript or with reduced motion. */
  var revealItems = Array.prototype.slice.call(
    document.querySelectorAll("[data-reveal]")
  );
  var motionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

  function revealAll() {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  if (!("IntersectionObserver" in window) || (motionQuery && motionQuery.matches)) {
    revealAll();
  } else {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    revealItems.forEach(function (item) {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.95) {
        item.classList.add("is-visible");
      } else {
        observer.observe(item);
      }
    });

    if (motionQuery && motionQuery.addEventListener) {
      motionQuery.addEventListener("change", function (event) {
        if (event.matches) {
          revealAll();
        }
      });
    }
  }
})();
