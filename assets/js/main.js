/**
 * Main interactive runtime for brayanortiz.com
 * - Hash-synced SPA tab router with Mode A / Mode B theme switching
 * - Mobile navigation drawer
 * - Research & Speaking filter controls
 * - Box Box Analytics Substack embed hydration & teardown modal
 * - Formspree AJAX inquiry submission
 */
(function () {
  "use strict";

  var VALID_TABS = ["overview", "bba", "research", "contact"];
  var DEFAULT_TAB = "overview";
  var config = window.SITE_CONFIG || {};
  var lastFocusedElement = null;

  function normalizeTab(rawHash) {
    var cleaned = (rawHash || "").replace(/^#/, "").trim().toLowerCase();
    return VALID_TABS.indexOf(cleaned) !== -1 ? cleaned : DEFAULT_TAB;
  }

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function hydrateConfiguration() {
    var profile = config.profile || {};
    var links = config.links || {};
    var features = config.features || {};
    var substack = config.substack || {};
    var formspree = config.formspree || {};

    if (profile.documentTitle) {
      document.title = profile.documentTitle;
    }

    document.querySelectorAll("[data-config-text]").forEach(function (el) {
      var key = el.getAttribute("data-config-text");
      if (key && profile[key]) {
        el.textContent = profile[key];
      }
    });

    document.querySelectorAll("[data-config-link]").forEach(function (el) {
      var key = el.getAttribute("data-config-link");
      if (key && links[key]) {
        el.setAttribute("href", links[key]);
      }
    });

    // Feature-flagged TikTok channel pill inside #bba
    var tiktokSlot = document.getElementById("bba-tiktok-channel");
    if (tiktokSlot && features.tiktokEnabled && links.tiktok) {
      var tiktokAnchor = document.createElement("a");
      tiktokAnchor.className = "channel-pill";
      tiktokAnchor.id = "bba-tiktok-channel";
      tiktokAnchor.href = links.tiktok;
      tiktokAnchor.target = "_blank";
      tiktokAnchor.rel = "noopener noreferrer";
      tiktokAnchor.setAttribute("data-umami-event", "click-tiktok");

      var labelSpan = document.createElement("span");
      labelSpan.textContent = "TikTok (@boxboxanalytics)";
      var arrowSpan = document.createElement("span");
      arrowSpan.setAttribute("aria-hidden", "true");
      arrowSpan.textContent = "↗";

      tiktokAnchor.appendChild(labelSpan);
      tiktokAnchor.appendChild(arrowSpan);
      tiktokSlot.replaceWith(tiktokAnchor);
    }

    // Substack iframe embed if configured with a real HTTPS URL
    var embedSlot = document.getElementById("substack-embed-slot");
    if (
      embedSlot &&
      substack.embedUrl &&
      /^https:\/\//i.test(substack.embedUrl) &&
      substack.embedUrl.indexOf("YOUR_SUBSTACK_EMBED_URL") === -1
    ) {
      var iframe = document.createElement("iframe");
      iframe.src = substack.embedUrl;
      iframe.height = "320";
      iframe.title = "Subscribe to Box Box Analytics on Substack";
      iframe.loading = "lazy";
      iframe.setAttribute("frameborder", "0");
      iframe.setAttribute("scrolling", "no");
      embedSlot.innerHTML = "";
      embedSlot.classList.add("is-loaded");
      embedSlot.appendChild(iframe);
    }

    // Formspree action endpoint
    var contactForm = document.getElementById("contact-form");
    if (contactForm && formspree.endpoint) {
      contactForm.setAttribute("action", formspree.endpoint);
    }
  }

  function applyTab(tabName, options) {
    var tab = VALID_TABS.indexOf(tabName) !== -1 ? tabName : DEFAULT_TAB;
    var opts = options || {};

    // Dual-mode theme switch (Mode A vs Mode B)
    document.documentElement.dataset.theme = tab === "bba" ? "telemetry" : "executive";

    // Toggle visible section
    document.querySelectorAll("[data-section]").forEach(function (section) {
      var isTarget = section.getAttribute("data-section") === tab;
      section.hidden = !isTarget;
      section.classList.toggle("is-active", isTarget);
    });

    // Update desktop & mobile nav states
    document.querySelectorAll("[data-route]").forEach(function (link) {
      var route = link.getAttribute("data-route");
      if (!link.classList.contains("nav-tab")) {
        return;
      }
      var isActive = route === tab;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (opts.updateHash) {
      var nextHash = "#" + tab;
      if (window.location.hash !== nextHash) {
        if (window.history && typeof window.history.pushState === "function") {
          window.history.pushState({ tab: tab }, "", nextHash);
        } else {
          window.location.hash = nextHash;
        }
      }
    }

    if (opts.scrollToTop) {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth"
      });
    }
  }

  function closeMobileDrawer() {
    var toggle = document.getElementById("mobile-menu-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) {
      return;
    }
    drawer.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

  function initNavigation() {
    var toggle = document.getElementById("mobile-menu-toggle");
    var drawer = document.getElementById("mobile-drawer");

    if (toggle && drawer) {
      toggle.addEventListener("click", function () {
        var expanded = toggle.getAttribute("aria-expanded") === "true";
        drawer.hidden = expanded;
        toggle.setAttribute("aria-expanded", String(!expanded));
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > 820 && !drawer.hidden) {
          closeMobileDrawer();
        }
      });
    }

    document.addEventListener("click", function (event) {
      var routeEl = event.target.closest("[data-route]");
      if (!routeEl) {
        return;
      }
      var targetTab = routeEl.getAttribute("data-route");
      if (VALID_TABS.indexOf(targetTab) === -1) {
        return;
      }
      event.preventDefault();
      closeMobileDrawer();
      applyTab(targetTab, { updateHash: true, scrollToTop: true });
    });

    window.addEventListener("hashchange", function () {
      applyTab(normalizeTab(window.location.hash), {
        updateHash: false,
        scrollToTop: true
      });
    });

    window.addEventListener("popstate", function () {
      applyTab(normalizeTab(window.location.hash), {
        updateHash: false,
        scrollToTop: false
      });
    });

    // Initial route resolution
    applyTab(normalizeTab(window.location.hash), {
      updateHash: false,
      scrollToTop: false
    });
  }

  function initResearchFilters() {
    var filterButtons = document.querySelectorAll("[data-research-filter]");
    var speakingGroup = document.getElementById("speaking-group");
    var publicationsGroup = document.getElementById("publications-group");
    if (!filterButtons.length || !speakingGroup || !publicationsGroup) {
      return;
    }

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var filter = button.getAttribute("data-research-filter");

        filterButtons.forEach(function (btn) {
          var active = btn === button;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });

        speakingGroup.hidden = filter === "publications";
        publicationsGroup.hidden = filter === "speaking";
      });
    });
  }

  function findTeardown(id) {
    var list = config.bbaTeardowns || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) {
        return list[i];
      }
    }
    return null;
  }

  function initTeardownModal() {
    var modal = document.getElementById("teardown-modal");
    var closeBtn = document.getElementById("modal-close-btn");
    var dismissBtn = document.getElementById("modal-dismiss-btn");
    var sectorEl = document.getElementById("modal-teardown-sector");
    var titleEl = document.getElementById("modal-teardown-title");
    var subtitleEl = document.getElementById("modal-teardown-subtitle");
    var summaryEl = document.getElementById("modal-teardown-summary");
    var methodsEl = document.getElementById("modal-teardown-methods");
    var tagsEl = document.getElementById("modal-teardown-tags");
    var ctaEl = document.getElementById("modal-substack-cta");

    if (!modal) {
      return;
    }

    function openModal(teardown) {
      lastFocusedElement = document.activeElement;

      sectorEl.textContent = teardown.sectorLabel || "TEARDOWN";
      titleEl.textContent = teardown.title || "";
      subtitleEl.textContent = teardown.subtitle || "";
      summaryEl.textContent = teardown.summary || "";

      methodsEl.innerHTML = "";
      (teardown.methodology || []).forEach(function (step) {
        var li = document.createElement("li");
        li.textContent = step;
        methodsEl.appendChild(li);
      });

      tagsEl.innerHTML = "";
      (teardown.tags || []).forEach(function (tag) {
        var chip = document.createElement("span");
        chip.className = "tag-chip";
        chip.textContent = tag;
        tagsEl.appendChild(chip);
      });

      var pubUrl = (config.substack && config.substack.publicationUrl) || (config.links && config.links.substack) || "https://boxboxanalytics.substack.com";
      ctaEl.href = teardown.articleUrl || pubUrl;

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function closeModal() {
      if (modal.hidden) {
        return;
      }
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    }

    document.querySelectorAll("[data-teardown-id]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var id = trigger.getAttribute("data-teardown-id");
        var teardown = findTeardown(id);
        if (!teardown) {
          return;
        }
        if (teardown.articleUrl && /^https:\/\//i.test(teardown.articleUrl)) {
          window.open(teardown.articleUrl, "_blank", "noopener,noreferrer");
          return;
        }
        openModal(teardown);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }
    if (dismissBtn) {
      dismissBtn.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (!modal.hidden) {
          closeModal();
        } else {
          closeMobileDrawer();
        }
      }
    });
  }

  function setFormStatus(statusEl, kind, message) {
    statusEl.hidden = false;
    statusEl.className = "form-status " + (kind === "success" ? "is-success" : "is-error");
    statusEl.textContent = message;
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    var statusEl = document.getElementById("contact-form-status");
    var submitBtn = document.getElementById("contact-submit-btn");

    if (!form || !statusEl || !submitBtn) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var gotcha = (form.querySelector("[name='_gotcha']") || {}).value || "";
      if (gotcha.trim() !== "") {
        // Honeypot tripped: silently acknowledge without forwarding.
        form.reset();
        setFormStatus(statusEl, "success", "Thank you — your message has been received.");
        return;
      }

      var nameInput = document.getElementById("contact-name");
      var emailInput = document.getElementById("contact-email");
      var typeInput = document.getElementById("contact-type");
      var messageInput = document.getElementById("contact-message");

      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      var inquiryType = typeInput.value;
      var message = messageInput.value.trim();

      if (!name || !email || !emailInput.checkValidity() || !message) {
        setFormStatus(
          statusEl,
          "error",
          "Please provide your name, a valid email address, and a brief message before submitting."
        );
        return;
      }

      var endpoint = form.getAttribute("action") || "";
      if (!endpoint || endpoint.indexOf("YOUR_FORMSPREE_ID") !== -1) {
        setFormStatus(
          statusEl,
          "error",
          "Contact form endpoint is not yet configured (replace YOUR_FORMSPREE_ID in assets/js/site-config.js and index.html to enable live Formspree delivery)."
        );
        return;
      }

      var originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      statusEl.hidden = true;

      fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          inquiry_type: inquiryType,
          message: message
        })
      })
        .then(function (response) {
          if (response.ok) {
            form.reset();
            setFormStatus(
              statusEl,
              "success",
              "Inquiry received. Thank you for reaching out — I will follow up shortly."
            );
            if (window.umami && typeof window.umami.track === "function") {
              window.umami.track("submit-contact-form", { inquiry_type: inquiryType });
            }
            return null;
          }
          return response.json().catch(function () {
            return {};
          }).then(function (payload) {
            var errMsg = (payload && payload.error) || "Unable to send inquiry right now. Please try again in a moment.";
            setFormStatus(statusEl, "error", errMsg);
          });
        })
        .catch(function () {
          setFormStatus(
            statusEl,
            "error",
            "Network error while submitting your inquiry. Please verify your connection and try again."
          );
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    hydrateConfiguration();
    initNavigation();
    initResearchFilters();
    initTeardownModal();
    initContactForm();
  });
})();
