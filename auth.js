const API = 'http://localhost:5000';

// Toggle password
function togglePassword() {
  const pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
}

// Register
async function register() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!username || !password) {
    alert("Fill all fields");
    return;
  }

  const res = await fetch(API + '/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();

  if (res.status !== 200) return alert(data.msg);

  alert("Registered successfully! Now login.");
}

// Login (MAIN REDIRECT LOGIC)
async function login() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!username || !password) {
    alert("Fill all fields");
    return;
  }

  const res = await fetch(API + '/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();

  if (res.status !== 200) return alert(data.msg);

  // ✅ Save user
  localStorage.setItem("user", JSON.stringify(data));

  // ✅ REDIRECT to main app
  window.location.href = "index.html";
}