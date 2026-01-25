document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".tab-content");

  // Default active (Account Overview)
  activateTab("account");

  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();

      const target = link.dataset.target;
      activateTab(target);
    });
  });

  function activateTab(targetId) {
    // Hide all sections
    sections.forEach(section => {
      section.classList.add("hidden");
    });

    // Remove active style from all links
    links.forEach(link => {
      link.classList.remove(
        "bg-primary/10",
        "text-primary",
        "shadow-lg",
        "shadow-primary/20"
      );
    });

    // Show selected section
    const activeSection = document.getElementById(targetId);
    if (activeSection) {
      activeSection.classList.remove("hidden");
    }

    // Highlight active nav
    const activeLink = document.querySelector(
      `.nav-link[data-target="${targetId}"]`
    );

    if (activeLink) {
      activeLink.classList.add(
        "bg-primary/10",
        "text-primary",
        "shadow-lg",
        "shadow-primary/20"
      );
    }
  }
  const cancelBtn = document.querySelector(".cancel-btn");

  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      activateTab("account");
    });
  }
  window.activateTab = activateTab;
});

