// Email button
document.getElementById('contact-link').addEventListener('click', function(event) {
  event.preventDefault(); 
  const user = 'xivenestrieal';
  const domain = 'gmail.com';
  location.href = 'mailto:' + [user, domain].join('@');
});
