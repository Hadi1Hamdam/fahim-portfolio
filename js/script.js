// F4HIM site-wide enhancements.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  // Social profile href values are intentionally not modified here.
});
