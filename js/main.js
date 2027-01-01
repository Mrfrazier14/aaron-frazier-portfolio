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
    "media-production":"Media kit or production support inquiry",
    "photography":"Photography inquiry",
    "videography":"Videography inquiry",
    "event-production":"Event or tech expo production inquiry",
    "ugc-production":"UGC or technology-product content inquiry"
  };
  var subjectField = document.getElementById("subject");
  var interest = new URLSearchParams(window.location.search).get("interest");
  if (subjectField && interest && Object.prototype.hasOwnProperty.call(subjects, interest) && !subjectField.value) {
    subjectField.value = subjects[interest];
  }

  // Prefill only known partner inquiry categories. Never submit automatically.
  var collaboration = document.getElementById("collaboration-type");
  if (collaboration && interest && !collaboration.value) {
    var validInterests = ["brand","educator","software","govtech","speaking","podcast-guest","podcast-sponsor","affiliate","video-editing","photography-videography","event-production","ugc-production","other"];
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


  // Motion is optional and never conceals content when JavaScript or observer support is unavailable.
  var prefersLessMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  function allowMotion() { return !prefersLessMotion || !prefersLessMotion.matches; }

  // Clickable, keyboard-accessible workflow explorer. All displayed strings are static authored content.
  var lab = document.getElementById("engineering-console");
  if (lab) {
    var workflows = {"ai":{"key":"ai","label":"AI Engineering","title":"Build reliable AI workflows","description":"Protect inputs, apply model or retrieval logic, then evaluate the result before delivery. Gray Fox AI showcases provider-facing and retrieval study labs; it is not a deployed intelligence system.","steps":[["01 · INPUT","Prompt & data"],["02 · GUARD","Validate & isolate"],["03 · PROCESS","Model / retrieval"],["04 · VERIFY","Evaluate & abstain"]],"link":"https://github.com/Mrfrazier14/divineguard-gray-fox-ai","linkLabel":"Explore Gray Fox AI code ↗"},"fullstack":{"key":"fullstack","label":"Full-Stack SWE","title":"Ship a thoughtful web application","description":"Connect a typed interface to validated APIs and persistence. The Access Granted Academy repository is a learning-platform project with TypeScript practice and tests.","steps":[["01 · FRONT END","React / TypeScript"],["02 · API","Validate requests"],["03 · DATA","Model persistence"],["04 · QA","Tests & review"]],"link":"https://github.com/Mrfrazier14/access-granted-academy","linkLabel":"Explore Academy code ↗"},"security":{"key":"security","label":"Cybersecurity","title":"Design safe access boundaries","description":"Treat authorization and tenant isolation as explicit engineering decisions. Practice with synthetic IAM tests, safe input handling and defensive design; never expose real client data.","steps":[["01 · IDENTIFY","User & context"],["02 · AUTHORIZE","Role + ownership"],["03 · ISOLATE","Scoped resources"],["04 · AUDIT","Evidence & tests"]],"link":"https://github.com/Mrfrazier14/divineguard-gray-fox-ai/pull/1","linkLabel":"Explore IAM practice PR ↗"},"lead":{"key":"lead","label":"Principal Engineering","title":"Lead through architecture and tradeoffs","description":"My principal engineering career roadmap emphasizes requirements, design decisions, failure modes, observability, mentoring and review. These are skills I am actively developing.","steps":[["01 · DISCOVER","Requirements"],["02 · DESIGN","Tradeoffs & ADR"],["03 · BUILD","Review & guide"],["04 · OPERATE","Reliability & learning"]],"link":"skills.html","linkLabel":"Explore engineering skill roadmap →"},"teach":{"key":"teach","label":"Education","title":"Turn engineering into teachable practice","description":"As an IT educator and Access Granted creator, I translate technical concepts into hands-on demonstrations, independent practice, assessment and useful feedback.","steps":[["01 · EXPLAIN","Core concept"],["02 · DEMO","Practical example"],["03 · PRACTICE","Guided lab"],["04 · TEACH BACK","Assess & reflect"]],"link":"index.html#workshops","linkLabel":"Explore workshops →"}};
    var controls = document.getElementById("lab-controls");
    var flow = document.getElementById("lab-flow");
    var title = document.getElementById("lab-title");
    var description = document.getElementById("lab-description");
    var modeLabel = document.getElementById("lab-mode-label");
    var evidence = document.getElementById("lab-evidence");
    var announcement = document.getElementById("lab-announcement");
    var stageCodes = Array.from(lab.querySelectorAll(".lab-stage-code"));
    var stageNames = Array.from(lab.querySelectorAll(".lab-stage-name"));
    var labButtons = Array.from(lab.querySelectorAll("[data-lab-mode]"));
    if (controls && flow && title && description && modeLabel && evidence && announcement && stageCodes.length === 4 && stageNames.length === 4 && labButtons.length === 5) {
      controls.hidden = false;
      function setWorkflow(key) {
        if (!Object.prototype.hasOwnProperty.call(workflows,key)) return;
        var mode = workflows[key];
        labButtons.forEach(function(button) { button.setAttribute("aria-pressed",String(button.dataset.labMode === key)); });
        modeLabel.textContent = mode.label;
        title.textContent = mode.title;
        description.textContent = mode.description;
        evidence.href = mode.link;
        evidence.textContent = mode.linkLabel;
        mode.steps.forEach(function(step,index) {
          stageCodes[index].textContent = step[0];
          stageNames[index].textContent = step[1];
        });
        announcement.textContent = mode.label + " workflow selected: " + mode.steps.map(function(step){return step[1];}).join(", ");
        flow.classList.remove("lab-run");
        if (allowMotion()) {
          // A single forced layout restarts the short, deliberate animation for each visitor selection.
          void flow.offsetWidth;
          flow.classList.add("lab-run");
        }
      }
      labButtons.forEach(function(button) { button.addEventListener("click",function(){setWorkflow(button.dataset.labMode);}); });
    }
  }

  if (allowMotion() && "IntersectionObserver" in window) {
    var revealTargets = document.querySelectorAll(".section-intro, .featured-project, .career-card, .ai-card");
    var revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("motion-enter");
        revealObserver.unobserve(entry.target);
      });
    },{threshold:.13});
    revealTargets.forEach(function(element) { revealObserver.observe(element); });
  }

  var reading = document.getElementById("reading-progress");
  if (reading && allowMotion() && window.requestAnimationFrame) {
    var scrollFrame = null;
    function updateReading() {
      scrollFrame = null;
      var height = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = height > 0 ? Math.max(0,Math.min(1,window.scrollY / height)) : 0;
      reading.style.setProperty("--read-progress",String(ratio));
    }
    function requestReading() {
      if (scrollFrame === null) scrollFrame = window.requestAnimationFrame(updateReading);
    }
    window.addEventListener("scroll",requestReading,{passive:true});
    window.addEventListener("resize",requestReading);
    requestReading();
  }


  // Manual, accessible creator slideshow. No auto-rotation; all panels remain readable without JS.
  var showcase = document.getElementById("creator-slideshow");
  if (showcase) {
    var showSlides = Array.from(showcase.querySelectorAll("[data-slide-index]"));
    var markers = Array.from(showcase.querySelectorAll("[data-slide-to]"));
    var nextSlide = document.getElementById("slide-next");
    var prevSlide = document.getElementById("slide-prev");
    var slideCount = document.getElementById("slide-count");
    var slideControls = document.getElementById("spotlight-controls");
    if (showSlides.length > 1 && markers.length === showSlides.length && nextSlide && prevSlide && slideCount && slideControls) {
      var activeSlide = 0;
      function showSlide(index, animate) {
        activeSlide = ((index % showSlides.length) + showSlides.length) % showSlides.length;
        showSlides.forEach(function(slide,i) {
          slide.hidden = i !== activeSlide;
          slide.classList.remove("slide-arrive");
          if (i === activeSlide && animate && allowMotion()) {
            void slide.offsetWidth;
            slide.classList.add("slide-arrive");
          }
        });
        markers.forEach(function(marker,i){marker.setAttribute("aria-pressed",String(i === activeSlide));});
        slideCount.textContent = (activeSlide+1) + " / " + showSlides.length;
      }
      slideControls.hidden = false;
      prevSlide.addEventListener("click",function(){showSlide(activeSlide-1,true);});
      nextSlide.addEventListener("click",function(){showSlide(activeSlide+1,true);});
      markers.forEach(function(marker,i){marker.addEventListener("click",function(){showSlide(i,true);});});
      showSlide(0,false);
    }
  }

  // A single staggered AI illustration animation when the row enters view.
  var botFlow = document.querySelector(".bot-flow");
  if (botFlow && allowMotion() && "IntersectionObserver" in window) {
    var botObserver = new IntersectionObserver(function(entries) {
      if (entries.some(function(entry){return entry.isIntersecting;})) {
        botFlow.classList.add("bot-awake");
        botObserver.disconnect();
      }
    },{threshold:.15});
    botObserver.observe(botFlow);
  }


  // Full-stack blueprint category controls; all cards are visible when scripts are off.
  var blueprintFilters = document.getElementById("blueprint-filters");
  var blueprintGrid = document.getElementById("blueprint-grid");
  var blueprintStatus = document.getElementById("blueprint-status");
  if (blueprintFilters && blueprintGrid && blueprintStatus) {
    var blueprintButtons = Array.from(blueprintFilters.querySelectorAll("[data-blueprint-filter]"));
    var blueprintCards = Array.from(blueprintGrid.querySelectorAll("[data-blueprint]"));
    if (blueprintButtons.length === 4 && blueprintCards.length) {
      blueprintFilters.hidden = false;
      function applyBlueprint(key) {
        if (!["all","core","delivery","advanced"].includes(key)) return;
        var count = 0;
        blueprintButtons.forEach(function(button){button.setAttribute("aria-pressed",String(button.dataset.blueprintFilter === key));});
        blueprintCards.forEach(function(card){
          card.hidden = key !== "all" && card.dataset.blueprint !== key;
          if (!card.hidden) count++;
        });
        blueprintStatus.textContent = count+" of "+blueprintCards.length+" skill areas";
      }
      blueprintButtons.forEach(function(button){button.addEventListener("click",function(){applyBlueprint(button.dataset.blueprintFilter);});});
      applyBlueprint("all");
    }
  }

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
