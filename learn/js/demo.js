import { log } from "./util.js";

// alert('Hi JS');

let title = document.querySelector("#title");
title.addEventListener("mouseenter", () => {
    title.style.color = "red";
    log("mouseenter");
});
title.addEventListener("mouseleave", () => {
    title.style.color = "black";
    log("mouseleave");
});
