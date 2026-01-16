// script.js - handles registration, login, validation, contact form, and dashboard protection

document.addEventListener('DOMContentLoaded', function () {
    // --- CONTACT FORM ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
  
        if (!name || !email || !message) {
          alert('Please fill in all contact fields.');
          return;
        }
  
        // Basic email check
        if (!/^\S+@\S+\.\S+$/.test(email)) {
          alert('Please enter a valid email address.');
          return;
        }
  
        alert('Message sent! Thank you for contacting B1G Iloilo.');
        contactForm.reset();
      });
    }
  
    // --- REGISTRATION ---
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
      registerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('regEmail').value.trim().toLowerCase();
        const password = document.getElementById('regPassword').value;
        const confirm = document.getElementById('confirmPassword').value;
        const msgEl = document.getElementById('regMessage');
  
        // Basic validation
        if (!fullName || !email || !password || !confirm) {
          alert('All fields are required.');
          return;
        }
  
        if (!/^\S+@\S+\.\S+$/.test(email)) {
          alert('Please enter a valid email address.');
          return;
        }
  
        if (password.length < 6) {
          alert('Password must be at least 6 characters.');
          return;
        }
  
        if (password !== confirm) {
          alert('Passwords do not match.');
          return;
        }
  
        // Save to localStorage (array of users)
        const key = 'b1g_users';
        const existing = JSON.parse(localStorage.getItem(key) || '[]');
  
        if (existing.some(u => u.email === email)) {
          alert('An account with this email already exists. Try logging in.');
          return;
        }
  
        existing.push({ name: fullName, email: email, password: password });
        localStorage.setItem(key, JSON.stringify(existing));
  
        // Show success
        msgEl.textContent = 'Registration complete! You can now log in.';
        alert('Registration complete!');
        registerForm.reset();
        // optional: redirect to login
        setTimeout(() => { window.location.href = 'login.html'; }, 700);
      });
    }
  
    // --- LOGIN ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim().toLowerCase();
        const password = document.getElementById('loginPassword').value;
        const messageEl = document.getElementById('loginMessage');
  
        if (!email || !password) {
          alert('Please fill in both email and password.');
          return;
        }
  
        const users = JSON.parse(localStorage.getItem('b1g_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
  
        if (!user) {
          alert('Invalid credentials. Please check your email and password.');
          if (messageEl) messageEl.textContent = 'Invalid credentials.';
          return;
        }
  
        // Successful login - save session (sessionStorage)
        sessionStorage.setItem('b1g_logged', JSON.stringify({ name: user.name, email: user.email }));
        alert('Welcome, ' + user.name + '!');
        window.location.href = 'dashboard.html';
      });
    }
  
    // --- DASHBOARD PROTECTION / WELCOME MESSAGE ---
    const welcomeEl = document.getElementById('welcome');
    if (welcomeEl) {
      const session = JSON.parse(sessionStorage.getItem('b1g_logged') || 'null');
      if (!session) {
        // not logged in -> redirect to login
        alert('You must be logged in to view the dashboard.');
        window.location.href = 'login.html';
      } else {
        welcomeEl.textContent = 'Welcome, ' + session.name + '!';
        const myDgroup = document.getElementById('myDgroup');
        if (myDgroup) {
          // example: show placeholder DGroup info
          myDgroup.textContent = 'You are currently in a waiting list for a DGroup. Check events for new groups or contact the leader.';
        }
      }
  
      const logoutBtn = document.getElementById('logoutBtn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
          sessionStorage.removeItem('b1g_logged');
          alert('You have been logged out.');
          window.location.href = 'index.html';
        });
      }
    }
  
    // --- GENERIC: set active nav link based on file name (small enhancement) ---
    (function setActiveNav() {
      const path = window.location.pathname.split('/').pop();
      const links = document.querySelectorAll('.nav-link');
      links.forEach(a => {
        if (a.getAttribute('href') === path) {
          a.classList.add('active');
        }
      });
    })();
  });
  