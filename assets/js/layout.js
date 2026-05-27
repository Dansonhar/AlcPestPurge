/* Injects shared chrome (header, sticky contacts, WhatsApp float, footer, lightbox)
   into interior pages. Set <body data-page="services"> to highlight nav. */
(function () {
  var page = document.body.getAttribute('data-page') || '';
  var nav = [
    ['index.html', 'Home', 'home'],
    ['about.html', 'About', 'about'],
    ['services.html', 'Services', 'services'],
    ['gallery.html', 'Photo', 'gallery'],
    ['news.html', 'Latest News', 'news'],
    ['contact.html', 'Contact', 'contact']
  ];
  var navHtml = nav.map(function (n) {
    return '<li><a class="' + (page === n[2] ? 'active' : '') + '" href="' + n[0] + '">' + n[1] + '</a></li>';
  }).join('');

  var header =
    '<header class="header"><div class="container">' +
      '<a class="logo" href="index.html"><img src="assets/images/logo.png" alt="ALC Pest Purge Solution Sdn. Bhd." /></a>' +
      '<button class="nav-toggle" aria-label="Menu">&#9776;</button>' +
      '<nav class="nav"><ul>' + navHtml + '</ul></nav>' +
    '</div></header>' +
    '<div class="sticky-contact">' +
      '<a class="sc-phone" href="tel:+60187676228" aria-label="Call"><i class="fa-solid fa-phone"></i></a>' +
      '<a class="sc-map" href="https://maps.google.com/?q=ALC+Pest+Purge+Solution+Cheras" target="_blank" rel="noopener" aria-label="Map"><i class="fa-solid fa-location-dot"></i></a>' +
      '<a class="sc-wa" href="https://wa.me/60187676228" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>' +
    '</div>' +
    '<div class="wa-float"><a class="wa-btn" href="https://wa.me/60187676228" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a><span class="wa-label">Further Assistance</span></div>';

  var footer =
    '<footer class="footer"><div class="container footer-grid">' +
      '<div><h4>Contact Us</h4><div class="footer-logo"><img src="assets/images/logo.png" alt="ALC Pest Purge Solution" /></div>' +
        '<p>ALC Pest Purge Solution Sdn. Bhd. offers expert pest control in Kuala Lumpur, covering termite, bed bug, mosquito, and general pest management services.</p>' +
        '<div class="social"><span>Follow us on</span><a href="https://www.facebook.com/" target="_blank" rel="noopener"><i class="fa-brands fa-facebook-f"></i></a></div></div>' +
      '<div><h4>Navigation</h4><ul>' +
        '<li><a href="index.html">Home</a></li><li><a href="about.html">About</a></li><li><a href="services.html">Services</a></li>' +
        '<li><a href="gallery.html">Photo</a></li><li><a href="news.html">Latest News</a></li><li><a href="contact.html">Contact</a></li>' +
        '<li><a href="privacy.html">Privacy Policy</a></li></ul></div>' +
      '<div><h4>Information</h4><ul class="fcontact">' +
        '<li><i class="fa-solid fa-location-dot"></i><span><b>Location</b>20-1, Jalan 9/95B, Taman Cheras Utama, 56100 Cheras, Kuala Lumpur, Malaysia.</span></li>' +
        '<li><i class="fa-solid fa-phone"></i><span><b>Contact Us</b><a href="tel:+60187676228">+6018-767 6228</a><br><a href="tel:+60164421573">+6016-442 1573</a></span></li>' +
        '<li><i class="fa-solid fa-envelope"></i><span><b>Email</b><a href="mailto:enquiry@alcpestpurge.com">enquiry@alcpestpurge.com</a></span></li></ul></div>' +
      '<div><h4>Location</h4><iframe title="ALC Pest Purge Solution location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Taman%20Cheras%20Utama%2056100%20Cheras%20Kuala%20Lumpur&t=&z=15&ie=UTF8&iwloc=&output=embed"></iframe></div>' +
    '</div>' +
    '<div class="footer-bottom"><div class="container">' +
      '<span>© 2025-2026 ALC Pest Purge Solution Sdn Bhd 202401001081 (1546932-U)</span>' +
      '<span>Powered by <a href="#">NEWPAGES</a> &nbsp;|&nbsp; Visitor: 24762</span>' +
    '</div></div></footer>' +
    '<div class="lightbox"><button class="close" aria-label="Close">&times;</button><img src="" alt="" /></div>';

  var hp = document.getElementById('site-header');
  var fp = document.getElementById('site-footer');
  if (hp) hp.outerHTML = header;
  if (fp) fp.outerHTML = footer;
})();
