const map = document.querySelector(".map-embed");
const cover = document.querySelector(".map-embed__cover");

if (map && cover) {
  cover.addEventListener("click", () => {
    map.classList.add("is-active");
  });

  document.addEventListener("click", (e) => {
    if (!map.contains(e.target)) {
      map.classList.remove("is-active");
    }
  });
}
