const navigation = document.getElementById("nav");
const openMenuButton = document.getElementById("abrir");
const closeMenuButton = document.getElementById("cerrar");
const menuBackdrop = document.getElementById("nav-backdrop");
const scrollProgressBar = document.getElementById("scroll-progress-bar");
const navigationLinks = [...navigation.querySelectorAll('a[href^="#"]')];
const navigationSections = navigationLinks
  .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
  .filter(Boolean);
let lockedScrollY = 0;
let activeUpdateQueued = false;

function setActiveNavigation(sectionId) {
  navigationLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("is-active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function updateActiveNavigation() {
  if (navigationSections.length === 0) {
    return;
  }

  const activationPoint = window.innerHeight * 0.38;
  let currentSection = navigationSections[0];

  navigationSections.forEach((section) => {
    if (section.getBoundingClientRect().top <= activationPoint) {
      currentSection = section;
    }
  });

  if (
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 2
  ) {
    currentSection = navigationSections[navigationSections.length - 1];
  }

  setActiveNavigation(currentSection.id);
}

function updateScrollProgress() {
  if (document.documentElement.classList.contains("menu-open")) {
    return;
  }

  const scrollableDistance =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress =
    scrollableDistance > 0
      ? Math.min(window.scrollY / scrollableDistance, 1)
      : 0;

  scrollProgressBar.style.transform = `scaleX(${progress})`;
}

function queueActiveNavigationUpdate() {
  if (activeUpdateQueued) {
    return;
  }

  activeUpdateQueued = true;
  window.requestAnimationFrame(() => {
    activeUpdateQueued = false;
    updateActiveNavigation();
    updateScrollProgress();
  });
}

function cleanUrlHash() {
  if (window.location.hash) {
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}`
    );
  }
}

function setMenuOpen(isOpen, returnFocus = false) {
  const wasOpen = navigation.classList.contains("is-open");
  if (isOpen && !wasOpen) {
    lockedScrollY = window.scrollY;
    document.body.style.top = `-${lockedScrollY}px`;
  }

  navigation.classList.toggle("is-open", isOpen);
  menuBackdrop.classList.toggle("is-visible", isOpen);
  document.documentElement.classList.toggle("menu-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  openMenuButton.setAttribute("aria-expanded", String(isOpen));

  if (!isOpen && wasOpen) {
    document.body.style.removeProperty("top");
    window.scrollTo({ top: lockedScrollY, left: 0, behavior: "instant" });
    updateScrollProgress();
  }

  if (isOpen) {
    closeMenuButton.focus({ preventScroll: true });
  } else if (returnFocus) {
    openMenuButton.focus({ preventScroll: true });
  }
}

openMenuButton.addEventListener("click", () =>
  setMenuOpen(!navigation.classList.contains("is-open"))
);
closeMenuButton.addEventListener("click", () => setMenuOpen(false, true));
menuBackdrop.addEventListener("click", () => setMenuOpen(false));

cleanUrlHash();

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href").slice(1);
    const target = document.getElementById(targetId);
    if (!target) {
      return;
    }

    event.preventDefault();
    if (navigation.classList.contains("is-open")) {
      setMenuOpen(false);
    }

    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start"
    });
    cleanUrlHash();

    if (navigationSections.some((section) => section.id === targetId)) {
      setActiveNavigation(targetId);
    }
  });
});

document.addEventListener("click", (event) => {
  if (
    navigation.classList.contains("is-open") &&
    !navigation.contains(event.target) &&
    !openMenuButton.contains(event.target)
  ) {
    setMenuOpen(false);
  }
});

window.addEventListener("scroll", queueActiveNavigationUpdate, { passive: true });
window.addEventListener("resize", queueActiveNavigationUpdate);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("is-open")) {
    setMenuOpen(false, true);
  }
});

document.getElementById("current-year").textContent = new Date().getFullYear();
updateActiveNavigation();
updateScrollProgress();
