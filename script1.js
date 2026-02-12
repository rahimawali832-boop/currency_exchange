// ----------------- Toggle password visibility -----------------
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

togglePassword.addEventListener('click', () => {
  const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
  passwordInput.setAttribute('type', type);
  togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
});

// ----------------- Form submission -----------------
const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = passwordInput.value;

  // Basic validation: ensure something is entered
  if(!username || !password){
    alert("Please enter your Gmail and password!");
    return;
  }

  // ✅ Redirect to your dashboard page
  window.location.href = "index.html"; // your currency dashboard page
});
