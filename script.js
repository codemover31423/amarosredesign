const reviewQuotes = [
  '"My vehicle looked better than when I bought it!"',
  '"The car looked brand new inside and out!"',
  '"When I want something to look its absolute best, Amaros is the one I trust."',
  '"They put pride into every wash, worth every penny!"',
  '"Friendly, professional and excellent service. They deliver the WOW factor."',
  '"Josh and the team are very nice and professional. They honestly care about the car and the owner."'
];

document.querySelectorAll(".stars, .review-grid blockquote span").forEach((stars) => {
  stars.textContent = "\u2605\u2605\u2605\u2605\u2605";
});

const heroReview = document.querySelector(".quote-card p");
let reviewIndex = 0;

if (heroReview) {
  setInterval(() => {
    reviewIndex = (reviewIndex + 1) % reviewQuotes.length;
    heroReview.classList.add("is-changing");

    window.setTimeout(() => {
      heroReview.textContent = reviewQuotes[reviewIndex];
      heroReview.classList.remove("is-changing");
    }, 260);
  }, 4200);
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

function setDetailsState(detail, shouldOpen) {
  if (detail.dataset.animating === "true") return;

  const content = detail.querySelector(".service-details, p");
  detail.dataset.animating = "true";

  if (shouldOpen) {
    detail.open = true;
    detail.classList.add("is-expanding");
    detail.classList.remove("price-flash");
    detail.offsetHeight;
    detail.classList.add("price-flash");
    window.setTimeout(() => detail.classList.remove("price-flash"), 520);

    if (content) {
      content.style.maxHeight = `${content.scrollHeight}px`;
    }

    window.setTimeout(() => {
      detail.classList.remove("is-expanding");
      detail.dataset.animating = "false";
      if (content) content.style.maxHeight = "";
    }, 390);
  } else {
    if (content) {
      content.style.maxHeight = `${content.scrollHeight}px`;
      content.offsetHeight;
      content.style.maxHeight = "0px";
    }

    detail.classList.add("is-collapsing");
    window.setTimeout(() => {
      detail.open = false;
      detail.classList.remove("is-collapsing");
      detail.dataset.animating = "false";
      if (content) content.style.maxHeight = "";
    }, 390);
  }
}

document.querySelectorAll(".compact-services details, .protection-grid details").forEach((detail) => {
  const summary = detail.querySelector("summary");

  summary.addEventListener("click", (event) => {
    event.preventDefault();
    const group = detail.closest(".compact-services, .protection-grid");
    const shouldOpen = !detail.open;

    if (shouldOpen) {
      group.querySelectorAll("details[open]").forEach((other) => {
        if (other !== detail) setDetailsState(other, false);
      });
    }

    setDetailsState(detail, shouldOpen);
  });
});

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
const closeButton = document.querySelector(".lightbox-close");
let lastFocusedElement = null;

lightbox.classList.remove("is-open");
lightbox.setAttribute("aria-hidden", "true");
document.body.classList.remove("lightbox-open");

function openLightbox(image) {
  lastFocusedElement = document.activeElement;
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = image.alt;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

document.querySelectorAll("[data-lightbox]").forEach((figure) => {
  const image = figure.querySelector("img");

  figure.tabIndex = 0;
  figure.setAttribute("role", "button");
  figure.setAttribute("aria-label", `View larger photo: ${image.alt}`);

  figure.addEventListener("click", () => openLightbox(image));
  figure.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(image);
    }
  });
});

closeButton.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
    closeLightbox();
  }
});
