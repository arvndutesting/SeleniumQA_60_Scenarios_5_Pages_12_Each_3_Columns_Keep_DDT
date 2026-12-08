(() => {
  const dropdowns = [...document.querySelectorAll("[data-nav-dropdown], .nav-dropdown")];
  function closeAll(except) {
    dropdowns.forEach((item) => {
      if (item === except) return;
      item.classList.remove("open");
      item.querySelector(".practice-dropdown-trigger,.dropdown-trigger")?.setAttribute("aria-expanded","false");
    });
  }
  dropdowns.forEach((item) => {
    const trigger = item.querySelector(".practice-dropdown-trigger,.dropdown-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", (event) => {
      event.preventDefault(); event.stopPropagation();
      const willOpen = !item.classList.contains("open");
      closeAll(item); item.classList.toggle("open",willOpen);
      trigger.setAttribute("aria-expanded",String(willOpen));
    });
    item.querySelectorAll(".practice-dropdown-menu a,.dropdown-menu a").forEach((link) => link.addEventListener("click", () => {
      item.classList.remove("open"); trigger.setAttribute("aria-expanded","false");
    }));
    item.addEventListener("mouseenter",() => {
      if (window.matchMedia("(hover:hover)").matches) { closeAll(item); item.classList.add("open"); trigger.setAttribute("aria-expanded","true"); }
    });
    item.addEventListener("mouseleave",() => {
      if (window.matchMedia("(hover:hover)").matches) { item.classList.remove("open"); trigger.setAttribute("aria-expanded","false"); }
    });
  });
  document.addEventListener("click",() => closeAll());
  document.addEventListener("keydown",(event) => {
    if(event.key==="Escape"){ closeAll(); document.querySelector(".practice-dropdown-trigger,.dropdown-trigger")?.focus(); }
  });
})();
