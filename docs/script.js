const header = document.querySelector("[data-header]");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  {
    rootMargin: "-35% 0px -50% 0px",
    threshold: [0.1, 0.35, 0.65],
  }
);

sections.forEach((section) => observer.observe(section));

const modal = document.querySelector("[data-lightbox-modal]");
const modalImage = modal.querySelector("img");
const closeButton = modal.querySelector(".lightbox-close");

const closeLightbox = () => {
  modal.hidden = true;
  modalImage.src = "";
  modalImage.alt = "";
  document.body.classList.remove("no-scroll");
};

document.querySelectorAll("[data-lightbox]").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    modalImage.src = button.dataset.lightbox;
    modalImage.alt = image ? image.alt : "Expanded paper figure";
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    closeButton.focus();
  });
});

closeButton.addEventListener("click", closeLightbox);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeLightbox();
});
