// script.js
document.addEventListener('DOMContentLoaded', function () {
  updateNavigation();
  setupForms();
});
console.log('Current page:', window.location.pathname);
console.log('Is logged in:', localStorage.getItem('isLoggedIn'));

function updateNavigation() {
  const path = window.location.pathname;
  const fileName = path.substring(path.lastIndexOf('/') + 1);
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  const navMenu = document.querySelector('nav ul');
  if (!navMenu) return;

  // Clear current nav
  navMenu.innerHTML = '';

  // Login and Signup pages: ONLY show Home
  if (fileName === 'login.html' || fileName === 'signup.html') {
    navMenu.innerHTML = '<li><a href="home.html">Home</a></li>';
    return;
  }

  // All other pages: show full nav
  let navItems = `
    <li><a href="home.html">Home</a></li>
    <li><a href="about.html">About</a></li>
    <li><a href="contact.html">Contact</a></li>
    <li><a href="help.html">Help</a></li>
  `;

  if (isLoggedIn) {
    navItems += '<li><a href="#" id="logout">Logout</a></li>';
  } else {
    navItems += '<li><a href="login.html">Login</a></li>';
  }

  navMenu.innerHTML = navItems;

  // Handle logout click
  const logoutLink = document.getElementById('logout');
  if (logoutLink) {
    logoutLink.addEventListener('click', function (e) {
      e.preventDefault();
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('user');
      alert('Logged out successfully!');
      updateNavigation(); // Update nav immediately
      // Optionally redirect to homepage
      // window.location.href = 'index.html';
    });
  }
}

function setupForms() {
  // Login Form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = document.getElementById('email').value;
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('user', email);
      alert('Login successful!');
      window.location.href = 'home.html'; // GO TO HOMEPAGE
    });
  }

  // Signup Form
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const pass = document.getElementById('signupPassword').value;
      const confirm = document.getElementById('confirmPassword').value;
      
      if (pass !== confirm) {
        alert('Passwords do not match!');
        return;
      }
      
      const email = document.getElementById('signupEmail').value;
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('user', email);
      alert('Account created!');
      window.location.href = 'index.html'; // GO TO HOMEPAGE
    });
  }

  // Contact Form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Message sent! We’ll contact you soon.');
      contactForm.reset();
    });
  }
}
images: [
  "img/property1-1.jpg",
  "img/property1-2.jpg",
  // ...
]
const img = document.createElement('img');
img.src = imageUrl;
img.style.display = index === 0 ? 'block' : 'none';