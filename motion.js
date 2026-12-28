/* Small helper for things that arrive once as you scroll.
   The bigger scenes are pure CSS in styles.css. Without this file the page still reads normally. */
(function () {
  /* On phones the menu closes once you pick something from it. */
  var nav = document.getElementById("site-nav");
  if (nav && nav.hidePopover) nav.addEventListener("click", function (e) {
    if (e.target.closest("a") && nav.matches(":popover-open")) nav.hidePopover();
  });

  if (!("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");

  document.querySelectorAll(".flow").forEach(function (flow) {
    Array.from(flow.children).forEach(function (step, i) { step.style.setProperty("--k", i); });
  });
  document.querySelectorAll(".tiles > .rv").forEach(function (tile, i) {
    tile.style.setProperty("--wait", (i % 3) * 70 + "ms");
  });

  /* The marker on "Follow one order" sits on the line, wherever the drawings put it. */
  var track = document.querySelector(".track"), rail = track && track.querySelector(".rail");
  if (rail && "ResizeObserver" in window) {
    new ResizeObserver(function () { track.style.setProperty("--rail", rail.offsetTop + "px"); }).observe(track);
  }

  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      seen.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll(".rv").forEach(function (el) { seen.observe(el); });
})();
