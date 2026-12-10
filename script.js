// Email button
document.getElementById('contact-link').addEventListener('click', function(event) {
  event.preventDefault(); 
  const user = 'xivenestrieal';
  const domain = 'gmail.com';
  location.href = 'mailto:' + [user, domain].join('@');
});

// ===== Contact icon (index only) =====
const contactLink = document.getElementById('contact-link');
if (contactLink) {
  contactLink.addEventListener('click', function (event) {
    event.preventDefault();
    location.href = 'mailto:' + ['xivenestrieal', 'gmail.com'].join('@');
  });
}

// ===== Sidebar: scroll to section when a summary is clicked =====
const summaries = document.querySelectorAll('summary[data-target]');
summaries.forEach(function (summary) {
  summary.addEventListener('click', function () {
    const section = document.getElementById(summary.dataset.target);
    if (section) {
      section.scrollIntoView();
    }
  });
});