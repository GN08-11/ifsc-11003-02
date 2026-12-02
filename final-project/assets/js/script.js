const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");
const overlay = document.getElementById("overlay");
const closeMenuButton = document.getElementById("close-menu");

menuButton.addEventListener("click", function() {
    menu.classList.toggle("active");
    overlay.classList.toggle("active");
});

closeMenuButton.addEventListener("click", function() {
    menu.classList.remove("active");
    overlay.classList.remove("active");
});

overlay.addEventListener("click", function() {
    menu.classList.remove("active");
    overlay.classList.remove("active");
});

const historyButton = document.getElementById("history-button");
const historyContent = document.getElementById("history-content");

historyButton.addEventListener("click", function() {
    historyContent.style.display = historyContent.style.display === "none" ? "block" : "none";
});

const differencesButton = document.getElementById("differences-button");
const differencesContent = document.getElementById("differences-content");

differencesButton.addEventListener("click", function() {
    differencesContent.style.display = differencesContent.style.display === "none" ? "block" : "none";
});