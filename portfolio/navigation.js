const navigationLinks = document.querySelectorAll('.site-nav a');

function updateCurrentLocation() {
  const section = ['#about', '#process', '#resume', '#contact'].includes(location.hash)
    ? location.hash
    : '#work';

  for (const link of navigationLinks) {
    if (link.hash === section) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

updateCurrentLocation();
window.addEventListener('hashchange', updateCurrentLocation);
