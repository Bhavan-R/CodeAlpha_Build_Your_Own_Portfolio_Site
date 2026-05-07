console.log("Portfolio Loaded 🚀");

// smooth navigation log (optional)
document.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener("click", () => {
    console.log("Scrolling to section...");
  });
});