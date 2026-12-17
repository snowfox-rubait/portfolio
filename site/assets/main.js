// Mark the current nav item (progressive enhancement; aria-current is also set in HTML).
(function () {
  var path = location.pathname.replace(/index\.html$/, "");
  document.querySelectorAll(".nav nav a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (href === path || (href !== "/" && path.indexOf(href) === 0)) {
      a.setAttribute("aria-current", "page");
    }
  });
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
