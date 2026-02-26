const API_BASE = "/api/v1";
const TOKEN_KEY = "demo_jwt";

const authMessage = document.getElementById("authMessage");

const setMessage = (text, type = "info") => {
  if (!authMessage) {
    return;
  }
  authMessage.textContent = text;
  authMessage.classList.remove("is-error", "is-success");
  if (type === "error") {
    authMessage.classList.add("is-error");
  }
  if (type === "success") {
    authMessage.classList.add("is-success");
  }
};

const getToken = () => localStorage.getItem(TOKEN_KEY);
const setToken = (token) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
};

const api = async (path, options = {}) => {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
};

document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;
    const res = await api("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
    setToken(res.data.token);
    setMessage("Kayıt başarılı. JWT token alındı.", "success");
  } catch (err) {
    setMessage(err.message, "error");
  }
});

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const res = await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
    setToken(res.data.token);
    setMessage("Giriş başarılı. JWT token alındı.", "success");
  } catch (err) {
    setMessage(err.message, "error");
  }
});
