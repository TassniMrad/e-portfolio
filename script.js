const nav = document.querySelector(".nav");
const pageViews = [...document.querySelectorAll("[data-page-view]")];
const navLinks = [...document.querySelectorAll(".nav a[data-page]")];

function showPage(name, updateHistory) {
  const page = pageViews.find((item) => item.dataset.pageView === name);
  if (!page) return;

  pageViews.forEach((item) => {
    const isActive = item === page;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-hidden", String(!isActive));
  });
  navLinks.forEach((link) => {
    const isActive = link.dataset.page === name;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  window.scrollTo(0, 0);
  if (updateHistory && window.location.hash !== `#${name}`) {
    window.history.pushState(null, "", `#${name}`);
  }
}

function pageNameFromHash(hash) {
  const target = document.querySelector(hash);
  return target?.closest("[data-page-view]")?.dataset.pageView || "home";
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;

  const pageName = link.dataset.page || pageNameFromHash(link.hash);
  if (!pageViews.some((page) => page.dataset.pageView === pageName)) return;

  event.preventDefault();
  showPage(pageName, true);
});

window.addEventListener("popstate", () => {
  showPage(pageNameFromHash(window.location.hash || "#home"), false);
});

showPage(pageNameFromHash(window.location.hash || "#home"), false);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const projectDetails = {
  beehive: {
    title: "Smart B",
    lead: "An AI-powered smart beehive monitoring concept created to improve the way beekeepers observe and understand hive conditions.",
    role: "Research, project design and technical presentation",
    milestone: "Top 3, ISS Project",
    images: [
      { src: "images/smart-b-team.jpg", alt: "Smart B project team" },
      { src: "images/smart-b-poster.jpg", alt: "Smart B project presentation poster" }
    ]
  },
  workplace: {
    title: "JARREB",
    lead: "Practice today. Perform tomorrow. JARREB is an AI-powered simulated workplace where students can practise real situations, build essential skills and prove they’re ready.",
    role: "Concept development, team collaboration and experience design",
    milestone: "Pitching for EOF, Entrepreneurs of the Future",
    images: [
      { src: "images/jarreb-workplace-simulator.png", alt: "JARREB AI-powered simulated workplace project poster" }
    ]
  },
  land: {
    title: "Reading the Land",
    lead: "A geomatics internship project involving spatial data, mapping workflows and a closer understanding of land and terrain.",
    role: "Geomatic tools and field-focused technical work",
    milestone: "Geomatic internship · OTC · June–July 2024",
    images: [
      { src: "images/otc-globe.png", alt: "Office of Topography and Cadastre emblem" }
    ]
  },
  car: {
    title: "On the Road",
    lead: "A C++ course project applying object-oriented programming principles to model vehicle behaviour and interactions.",
    role: "Object-oriented design and implementation",
    milestone: "Course project",
    images: [
      { src: "images/car-rental-app.png", alt: "Car rental application interface" }
    ]
  }
};

const modal = document.querySelector(".modal");
const modalTitle = document.querySelector("#modal-title");
const modalLead = document.querySelector("#modal-lead");
const modalRole = document.querySelector("#modal-role");
const modalMilestone = document.querySelector("#modal-milestone");
const modalGallery = document.querySelector("#modal-gallery");

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  modal.querySelector(".modal-close").focus();
}

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => {
    const detail = projectDetails[card.dataset.project];
    modalTitle.textContent = detail.title;
    modalLead.textContent = detail.lead;
    modalRole.textContent = detail.role;
    modalMilestone.textContent = detail.milestone;
    modalGallery.replaceChildren();
    (detail.images || []).forEach((image) => {
      const photo = document.createElement("img");
      photo.src = image.src;
      photo.alt = image.alt;
      photo.loading = "lazy";
      modalGallery.append(photo);
    });
    modalGallery.hidden = !detail.images?.length;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();
  });
});

document.querySelector(".modal-close").addEventListener("click", closeModal);
document.querySelector(".modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});
