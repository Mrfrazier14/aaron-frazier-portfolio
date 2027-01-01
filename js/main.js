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

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
