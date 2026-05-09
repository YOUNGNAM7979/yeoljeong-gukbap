const header = document.querySelector(".site-header");

const updateHeader = () => {
  const scrolled = window.scrollY > 24;
  header.style.background = scrolled
    ? "rgba(24, 21, 18, 0.94)"
    : "linear-gradient(180deg, rgba(15, 12, 10, 0.72), rgba(15, 12, 10, 0))";
  header.style.boxShadow = scrolled ? "0 12px 34px rgba(24, 21, 18, 0.18)" : "none";
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
