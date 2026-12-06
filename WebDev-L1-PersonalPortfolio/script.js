// Marks the nav link of the section you are currently reading.
// Smooth scrolling itself is done in the CSS (scroll-behavior: smooth).

var sections = document.querySelectorAll("main section");
var links = document.querySelectorAll(".nav a");

function setActiveLink() {
  var current = "home";
  var position = window.scrollY + 160;

  sections.forEach(function (section) {
    if (section.offsetTop <= position) {
      current = section.id;
    }
  });

  // the contact section is short, so also check if we hit the bottom of the page
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
    current = "contact";
  }

  links.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", setActiveLink);
setActiveLink();