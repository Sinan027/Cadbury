
  document.addEventListener("click", (e) => {
    const overlay = document.getElementById("searchOverlay");
    const input = document.getElementById("cadSearchInput");

    if (e.target.closest("[data-search-open]")) {
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      setTimeout(() => input && input.focus(), 60);
    }

    if (e.target.closest("[data-search-close]")) {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const overlay = document.getElementById("searchOverlay");
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  });

document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("searchOverlay");
  const input = document.getElementById("cadSearchInput");

  // open
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-search-open]")) {
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      setTimeout(() => input && input.focus(), 60);
    }

    // close
    if (e.target.closest("[data-search-close]")) {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (input) input.value = "";
    }
  });

  // ESC close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (input) input.value = "";
    }
  });
});
