const outer = document.querySelector(".outer");
const inner = document.querySelector(".inner");

outer.addEventListener("click", () => {
  console.log("ouuter");
});

console.log("inner");
inner.addEventListener("click", (event) => {
  event.stopPropagation();
});
