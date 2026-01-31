// Elements
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const message = document.getElementById('message');

// Toggle forms
loginBtn.addEventListener('click', () => {
  loginForm.style.display = 'block';
  registerForm.style.display = 'none';
  loginBtn.classList.add('active');
  registerBtn.classList.remove('active');
  message.textContent = '';
});

registerBtn.addEventListener('click', () => {
  loginForm.style.display = 'none';
  registerForm.style.display = 'block';
  registerBtn.classList.add('active');
  loginBtn.classList.remove('active');
  message.textContent = '';
});

// Register user
registerForm.addEventListener('submit', e => {
  e.preventDefault();
  const username = document.getElementById('registerUsername').value.trim();
  const password = document.getElementById('registerPassword').value;

  if (localStorage.getItem(username)) {
    message.textContent = "Username already exists!";
    return;
  }

  localStorage.setItem(username, password);
  message.style.color = 'green';
  message.textContent = "Registration successful! You can login now.";
  registerForm.reset();
});

// Login user
loginForm.addEventListener('submit', e => {
  e.preventDefault();
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value;

  const storedPassword = localStorage.getItem(username);

  if (!storedPassword) {
    message.textContent = "Username not found!";
  } else if (storedPassword !== password) {
    message.textContent = "Incorrect password!";
  } else {
    // Redirect to secured page
    localStorage.setItem('loggedInUser', username);
    window.location.href = 'secured.html';
  }
});
