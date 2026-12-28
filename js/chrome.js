(function () {
  const year = new Date().getFullYear();
  // GitHub Pages also serves /about for about.html, so match both forms.
  let path = location.pathname.split("/").pop() || "index.html";
  if (path.indexOf(".") === -1) path += ".html";

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      '<div class="wrap header-inner">' +
      '<a class="brand" href="index.html">' +
      '<span class="brand-name">16-type personality profile</span>' +
      '<span class="brand-by">Dr Elijah Ting<br><em>Executive Doctorate in Learning &amp; Development</em></span>' +
      "</a>" +
      '<nav class="nav" aria-label="Primary">' +
      '<a href="index.html" data-nav="index.html">Home</a>' +
      '<a href="about.html" data-nav="about.html">How it is read</a>' +
      '<a href="privacy.html" data-nav="privacy.html">Privacy</a>' +
      "</nav></div>";
    header.querySelectorAll("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === path) a.setAttribute("aria-current", "page");
    });
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML =
      '<div class="wrap">' +
      '<div class="footer-grid">' +
      "<div><h2>Dr Elijah Ting</h2>" +
      '<p class="footer-degree"><em>Executive Doctorate in Learning &amp; Development</em></p>' +
      '<p><a href="mailto:elijah@drelijah.org">elijah@drelijah.org</a> · ' +
      '<a href="https://www.linkedin.com/in/drelijah/" rel="noopener me" target="_blank">LinkedIn</a></p></div>' +
      "<div><h2>This profile</h2><ul>" +
      '<li><a href="index.html">Home</a></li>' +
      '<li><a href="test.html">Start the profile</a></li>' +
      '<li><a href="about.html">How it is read</a></li>' +
      '<li><a href="privacy.html">Privacy</a></li>' +
      '<li><a href="contact.html">Book a session</a></li>' +
      "</ul></div>" +
      "<div><h2>The practice</h2><ul>" +
      '<li><a href="https://big5.drelijah.org">Big Five assessment</a></li>' +
      '<li><a href="https://drelijah.org">drelijah.org</a></li>' +
      "</ul></div></div>" +
      '<div class="copyright">© ' + year + " Dr Elijah Ting</div>" +
      '<p class="credential">Dr Elijah Ting holds an Executive Doctorate in Learning &amp; Development from East Bridge University, a private university in Paris.</p>' +
      "</div>";
  }
})();
