(() => {
  const body = document.body;
  const savedTheme = localStorage.getItem("adamhall-theme");
  if (savedTheme === "dark") body.classList.add("dark");

  document.querySelectorAll(".theme-toggle").forEach(button => {
    button.addEventListener("click", () => {
      body.classList.toggle("dark");
      localStorage.setItem("adamhall-theme", body.classList.contains("dark") ? "dark" : "light");
    });
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.querySelector("span").textContent = isOpen ? "－" : "＋";
    });
  }

  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("http")) return;
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = new URL(link.href, window.location.href);
      if (target.origin !== window.location.origin) return;
      event.preventDefault();
      body.classList.add("page-leaving");
      window.setTimeout(() => { window.location.href = target.href; }, 150);
    });
  });
})();
const progressBar = document.querySelector('.reading-progress');

if (progressBar) {
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();
}