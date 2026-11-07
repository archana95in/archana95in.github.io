document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("tabLinks");

  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  links.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  var themeToggle = document.getElementById("themeToggle");
  themeToggle.addEventListener("click", function () {
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (isLight) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
    }
  });

  var navLinks = links.querySelectorAll("a");
  if ("IntersectionObserver" in window) {
    var sectionMap = {};
    navLinks.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var section = document.getElementById(id);
      if (section) sectionMap[id] = link;
    });

    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = sectionMap[entry.target.id];
        if (!link || !entry.isIntersecting) return;
        navLinks.forEach(function (l) { l.classList.remove("active"); });
        link.classList.add("active");
      });
    }, { threshold: 0, rootMargin: "-40% 0px -55% 0px" });

    Object.keys(sectionMap).forEach(function (id) {
      navObserver.observe(document.getElementById(id));
    });
  }

  document.querySelectorAll(".copy-email-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-copy-email");
      if (!email || !navigator.clipboard || !navigator.clipboard.writeText) return;

      navigator.clipboard.writeText(email).then(function () {
        btn.classList.add("copied");
        btn.setAttribute("aria-label", "Email address copied");
        setTimeout(function () {
          btn.classList.remove("copied");
          btn.setAttribute("aria-label", "Copy email address");
        }, 1800);
      }).catch(function () {
        // Clipboard write failed (e.g. permissions) -- the mailto Email
        // pill right next to this button still works as a fallback.
      });
    });
  });

  var scrollProgress = document.getElementById("scrollProgress");
  var backToTop = document.getElementById("backToTop");
  var scrollTicking = false;

  function updateOnScroll() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + "%";
    backToTop.classList.toggle("visible", scrollTop > 500);
    scrollTicking = false;
  }

  window.addEventListener("scroll", function () {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateOnScroll);
      scrollTicking = true;
    }
  }, { passive: true });

  updateOnScroll();

  var revealTargets = document.querySelectorAll(".reveal");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (el) { el.classList.add("in-view"); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -60px 0px" });

  revealTargets.forEach(function (el) { observer.observe(el); });
});
