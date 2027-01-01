// Aaron Frazier — personal site scripts

document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    links.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (toggle) toggle.setAttribute("aria-expanded", "false");

  // A known offer link pre-fills the ordinary contact form subject; no auto-submit.
  var subjects = {
    "consulting":"Engineering consulting inquiry",
    "tutoring":"Private technical lesson inquiry",
    "mentoring":"Career & engineering mentorship inquiry",
    "mentoring-bundle":"Four-session mentorship bundle inquiry",
    "paired-lesson":"Paired private lesson inquiry",
    "workshop":"Group workshop inquiry",
    "brand":"Access Granted brand collaboration inquiry",
    "sponsored-short":"Sponsored short-form feature inquiry",
    "educational-video":"Educational product video inquiry",
    "creator-combo":"Creator combo inquiry",
    "ambassador":"Ambassador or educator collaboration inquiry",
    "short-edit":"Short-form video edit inquiry",
    "youtube-edit":"YouTube video edit inquiry",
    "podcast-edit":"Podcast editing inquiry",
    "media-production":"Media kit or production support inquiry"
  };
  var subjectField = document.getElementById("subject");
  var interest = new URLSearchParams(window.location.search).get("interest");
  if (subjectField && interest && Object.prototype.hasOwnProperty.call(subjects, interest) && !subjectField.value) {
    subjectField.value = subjects[interest];
  }

  // Prefill only known partner inquiry categories. Never submit automatically.
  var collaboration = document.getElementById("collaboration-type");
  if (collaboration && interest && !collaboration.value) {
    var validInterests = ["brand","educator","software","govtech","speaking","podcast-guest","podcast-sponsor","affiliate","video-editing","other"];
    if (validInterests.includes(interest)) collaboration.value = interest;
  }

  // Netlify removes the detection attributes from processed HTML.
  // If the deployed form is not processed yet, let the visitor prepare a
  // regular email draft instead of submitting to an unregistered endpoint.
  function setupInquiry(formId, buttonId, statusId, isPartner) {
    var form = document.getElementById(formId);
    var submit = document.getElementById(buttonId);
    var status = document.getElementById(statusId);
    if (!form || !submit || !status) return;
    var needsEmail = form.hasAttribute("data-netlify") || form.hasAttribute("netlify");
    submit.disabled = false;
    if (!needsEmail) {
      status.textContent = "Submit your inquiry through the online form. No payment is required.";
      return;
    }
    submit.textContent = "Prepare email inquiry";
    status.textContent = "Online form delivery is being configured. This button opens an email draft in your own email app; please send it to complete your inquiry.";
    form.addEventListener("submit", function(event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      function value(name) {return String(data.get(name) || "").trim();}
      var type = isPartner ? value("collaboration-type") : "";
      var recipient = isPartner && ["govtech","software"].includes(type)
        ? "aaronfrazier@dgitservices.onmicrosoft.com" : "aaronfrazier14@gmail.com";
      var subject = isPartner ? "Access Granted collaboration inquiry: " + type : (value("subject") || "Portfolio inquiry");
      var body = "Name: " + value("name") + "\nEmail: " + value("email") + "\n";
      if (isPartner) {
        body += "Organization: " + value("organization") + "\nWebsite/profile: " + value("website") + "\nCollaboration: " + type + "\nPreferred timing: " + value("timeline") + "\nEstimated budget: " + value("budget") + "\n";
      }
      body += "\n" + value("message");
      window.location.href = "mailto:" + recipient + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      status.textContent = "Your email draft is ready to open. Send it from your email app, or contact Aaron using the displayed email address. Nothing has been sent automatically.";
    });
  }
  setupInquiry("partnership-form","partner-submit","partner-form-mode",true);
  setupInquiry("contact-form","contact-submit","contact-form-mode",false);

  // Progressive-enhancement filters for the featured, public project cards.
  var filters = document.getElementById("project-filters");
  var grid = document.getElementById("feature-grid");
  var filterStatus = document.getElementById("filter-status");
  if (filters && grid && filterStatus) {
    var cards = Array.from(grid.querySelectorAll("[data-categories]"));
    var buttons = Array.from(filters.querySelectorAll("[data-filter]"));
    filters.hidden = false;
    function applyFilter(key) {
      var visible = 0;
      buttons.forEach(function(button) { button.setAttribute("aria-pressed", String(button.dataset.filter === key)); });
      cards.forEach(function(card) {
        card.hidden = key !== "all" && !card.dataset.categories.split(" ").includes(key);
        if (!card.hidden) visible += 1;
      });
      filterStatus.textContent = visible + " of " + cards.length + " featured projects";
    }
    buttons.forEach(function(button) { button.addEventListener("click", function() { applyFilter(button.dataset.filter); }); });
    applyFilter("all");
  }

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
