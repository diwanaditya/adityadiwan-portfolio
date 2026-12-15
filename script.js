const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const open = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const projects = Array.from(document.querySelectorAll(".project"));
const filterButtons = Array.from(document.querySelectorAll(".filter"));
const searchInput = document.getElementById("projectSearch");
const noProjects = document.getElementById("noProjects");
let activeFilter = "all";

function filterProjects() {
  const query = (searchInput?.value || "").trim().toLowerCase();
  let visible = 0;

  projects.forEach((project) => {
    const categoryMatches = activeFilter === "all" || project.dataset.category === activeFilter;
    const searchMatches = !query || `${project.dataset.search} ${project.textContent}`.toLowerCase().includes(query);
    const show = categoryMatches && searchMatches;
    project.hidden = !show;
    if (show) visible += 1;
  });

  if (noProjects) noProjects.hidden = visible !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    filterProjects();
  });
});

if (searchInput) searchInput.addEventListener("input", filterProjects);

const navLinks = Array.from(document.querySelectorAll(".navigation a"));
const sections = Array.from(document.querySelectorAll("main section[id]"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-18% 0px -70% 0px" });
  sections.forEach((section) => observer.observe(section));
}
