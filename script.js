"use strict";

const backToTop = document.querySelector("#back-top");
const heading = document.querySelector("#headline");

if (backToTop && heading) {
  heading.tabIndex = -1;
  backToTop.addEventListener("click", () => {
    // Give keyboard and screen-reader users the same landing point.
    heading.focus({ preventScroll: true });
  });
}
