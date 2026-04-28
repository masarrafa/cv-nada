/* =========================
File: script.js
========================= */

const btn = document.getElementById("darkModeBtn");

btn.onclick = () => {
    document.body.classList.toggle("dark-mode");
};