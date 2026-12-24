// ═══════════════════════════════════════════════════════════════
// PlayHub — Cookie consent banner
//
// Google AdSense is the only ad provider; it is under review and not loaded
// yet, so no ad code runs on the site. No Google Analytics.
//
// The visitor's choice is stored in localStorage (key: playhub-consent-v1).
// ═══════════════════════════════════════════════════════════════

(function () {
  "use strict";

  var KEY = "playhub-consent-v1";

  var stored = null;
  try {
    stored = window.localStorage.getItem(KEY);
  } catch (e) {
    stored = null;
  }

  function privacyHref() {
    // Pages live one level deep in /es, /fr, /games; the root-level
    // pages (index.html, board-games.html, …) are at depth 0.
    var parts = window.location.pathname.split("/").filter(Boolean);
    var last = parts.length ? parts[parts.length - 1] : "";
    var depth = last.indexOf(".") !== -1 ? parts.length - 1 : parts.length;
    return new Array(depth + 1).join("../") + "privacy.html";
  }

  function setChoice(state) {
    try {
      window.localStorage.setItem(KEY, state);
    } catch (e) {
      /* storage unavailable — still apply for this page view */
    }
    var el = document.getElementById("cookie-consent");
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function buildBanner(force) {
    if (!force && (stored === "granted" || stored === "denied")) return;
    var existing = document.getElementById("cookie-consent");
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

    var banner = document.createElement("div");
    banner.id = "cookie-consent";
    banner.className = "cookie-consent";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Cookie consent");
    banner.innerHTML =
      '<p class="cookie-consent__text">This site may use cookies to show ' +
      "ads from Google. See our " +
      '<a href="' + privacyHref() + '">Privacy Policy</a>.</p>' +
      '<div class="cookie-consent__actions">' +
      '<button type="button" class="cookie-consent__btn cookie-consent__btn--ghost" data-consent="denied">Decline</button>' +
      '<button type="button" class="cookie-consent__btn cookie-consent__btn--primary" data-consent="granted">Accept</button>' +
      "</div>";

    banner.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-consent]");
      if (!btn) return;
      setChoice(btn.getAttribute("data-consent"));
    });

    document.body.appendChild(banner);
  }

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  // Allow other UI (e.g. a "cookie settings" button) to re-open the banner.
  window.PlayHubConsent = {
    open: function () {
      buildBanner(true);
    }
  };

  ready(function () {
    buildBanner();

    var buttons = document.querySelectorAll("[data-cookie-settings]");
    for (var i = 0; i < buttons.length; i++) {
      (function (btn) {
        btn.addEventListener("click", function (event) {
          event.preventDefault();
          buildBanner(true);
        });
      })(buttons[i]);
    }
  });
})();
