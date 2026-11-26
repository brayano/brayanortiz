/**
 * Hydration logic for the standalone mobile bio hub (/links/index.html)
 */
(function () {
  "use strict";

  var config = window.SITE_CONFIG || {};
  var profile = config.profile || {};
  var links = config.links || {};
  var features = config.features || {};

  function hydrateText() {
    var nodes = document.querySelectorAll("[data-config-text]");
    nodes.forEach(function (node) {
      var key = node.getAttribute("data-config-text");
      if (key && profile[key]) {
        node.textContent = profile[key];
      }
    });
  }

  function hydrateLinks() {
    var anchors = document.querySelectorAll("[data-config-link]");
    anchors.forEach(function (anchor) {
      var key = anchor.getAttribute("data-config-link");
      if (key && links[key]) {
        anchor.setAttribute("href", links[key]);
      }
    });
  }

  function hydrateTikTokSlot() {
    var slot = document.getElementById("bio-tiktok-slot");
    if (!slot) {
      return;
    }

    if (features.tiktokEnabled && links.tiktok) {
      var activeLink = document.createElement("a");
      activeLink.className = "bio-card";
      activeLink.href = links.tiktok;
      activeLink.target = "_blank";
      activeLink.rel = "noopener noreferrer";
      activeLink.setAttribute("data-umami-event", "click-tiktok");

      var leading = document.createElement("div");
      leading.className = "bio-card-leading";

      var textWrap = document.createElement("div");
      textWrap.className = "bio-card-text";

      var title = document.createElement("span");
      title.className = "bio-card-title";
      title.textContent = "Follow @boxboxanalytics on TikTok";

      var sub = document.createElement("span");
      sub.className = "bio-card-sub";
      sub.textContent = "Short-form F1 telemetry breakdowns";

      var arrow = document.createElement("span");
      arrow.className = "bio-card-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";

      textWrap.appendChild(title);
      textWrap.appendChild(sub);
      leading.appendChild(textWrap);
      activeLink.appendChild(leading);
      activeLink.appendChild(arrow);

      slot.replaceWith(activeLink);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    hydrateText();
    hydrateLinks();
    hydrateTikTokSlot();
  });
})();
