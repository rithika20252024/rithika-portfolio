const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
if ("IntersectionObserver" in window && !reducedMotion) {
  document.documentElement.classList.add("js-motion");
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.08 },
  );
  document
    .querySelectorAll(".reveal")
    .forEach((element) => observer.observe(element));
}
const progress = document.querySelector(".progress");
let scheduled = false;
function updateProgress() {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${distance > 0 ? (window.scrollY / distance) * 100 : 0}%`;
  scheduled = false;
}
window.addEventListener(
  "scroll",
  () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateProgress);
    }
  },
  { passive: true },
);
window.addEventListener("resize", updateProgress);
updateProgress();
const projectSearch = document.querySelector("#project-search");
const projectLanguage = document.querySelector("#project-language");
const projectCards = [...document.querySelectorAll(".archive-card")];
function filterProjects() {
  const query = projectSearch.value.trim().toLowerCase();
  let count = 0;
  projectCards.forEach((card) => {
    const matches =
      card.dataset.search.includes(query) &&
      (projectLanguage.value === "all" ||
        card.dataset.language === projectLanguage.value);
    card.hidden = !matches;
    if (matches) count++;
  });
  document.querySelector("#project-count").textContent =
    `Showing ${count} of ${projectCards.length} repositories`;
  document.querySelector("#no-projects").hidden = count > 0;
}
projectSearch.addEventListener("input", filterProjects);
projectLanguage.addEventListener("change", filterProjects);
