const API_BASE = "/api/v1";
const TOKEN_KEY = "demo_jwt";

const output = document.getElementById("adminOutput");
const tokenPreview = document.getElementById("adminTokenPreview");
const sessionInfo = document.getElementById("adminSessionInfo");
const userList = document.getElementById("userList");
const adminProtectedArea = document.getElementById("adminProtectedArea");

const log = (data) => {
  output.textContent = typeof data === "string" ? data : JSON.stringify(data, null, 2);
};

const getToken = () => localStorage.getItem(TOKEN_KEY);
const setToken = (token) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
  syncSessionUI();
};

const syncSessionUI = () => {
  const token = getToken();
  if (tokenPreview) {
    tokenPreview.value = token ?? "";
  }
  if (sessionInfo) {
    sessionInfo.textContent = token ? "Aktif admin token var" : "Token yok";
  }
};

const setPanelAccess = (allowed) => {
  if (!adminProtectedArea) {
    return;
  }

  if (allowed) {
    adminProtectedArea.classList.remove("is-hidden");
  } else {
    adminProtectedArea.classList.add("is-hidden");
  }
};

const api = async (path, options = {}) => {
  const token = getToken();
  if (path !== "/auth/login" && !token) {
    throw new Error("Önce admin kullanıcı adı ve şifre ile giriş yapmalısın.");
  }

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

const toQueryString = (params) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      query.set(key, String(value).trim());
    }
  });
  const queryString = query.toString();
  return queryString ? `?${queryString}` : "";
};

const renderUsers = (users) => {
  userList.innerHTML = "";

  if (!users.length) {
    const empty = document.createElement("li");
    empty.className = "list-empty";
    empty.textContent = "Kayıt bulunamadı.";
    userList.appendChild(empty);
    return;
  }

  users.forEach((user) => {
    const li = document.createElement("li");
    li.className = "list-row";
    li.innerHTML = `
      <div class="list-email">${user.email}</div>
      <div>${user.role}</div>
      <div class="list-hash">${user.passwordHash}</div>
      <div class="list-action">
        <button type="button" class="secondary" data-action="delete-user" data-id="${user.id}">Sil</button>
      </div>
    `;
    userList.appendChild(li);
  });
};

const loadUsers = async () => {
  const query = toQueryString({
    email: document.getElementById("userFilterEmail").value,
    role: document.getElementById("userFilterRole").value,
    page: document.getElementById("userFilterPage").value || 1,
    limit: document.getElementById("userFilterLimit").value || 10
  });

  const res = await api(`/users${query}`);
  renderUsers(res.data);
  log(res);
};

const loadAll = async () => {
  await loadUsers();
};

document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const email = document.getElementById("adminEmail").value;
    const password = document.getElementById("adminPassword").value;
    const res = await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });

    if (res.data.user.role !== "ADMIN") {
      setToken("");
      setPanelAccess(false);
      throw new Error("Bu panel sadece ADMIN kullanıcılar içindir.");
    }

    setToken(res.data.token);
    setPanelAccess(true);
    await loadAll();
    log(res);
  } catch (err) {
    log(err.message);
  }
});

document.getElementById("adminLogoutBtn").addEventListener("click", () => {
  setToken("");
  setPanelAccess(false);
  userList.innerHTML = "";
  log("Çıkış yapıldı");
});

document.getElementById("loadAllBtn").addEventListener("click", async () => {
  try {
    await loadAll();
  } catch (err) {
    log(err.message);
  }
});

document.getElementById("userFilterForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await loadUsers();
  } catch (err) {
    log(err.message);
  }
});

document.getElementById("createUserForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const body = {
      email: document.getElementById("createUserEmail").value,
      password: document.getElementById("createUserPassword").value,
      role: document.getElementById("createUserRole").value
    };

    const res = await api("/users", {
      method: "POST",
      body: JSON.stringify(body)
    });

    document.getElementById("createUserForm").reset();
    await loadUsers();
    log(res);
  } catch (err) {
    log(err.message);
  }
});

userList.addEventListener("click", async (e) => {
  const target = e.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }

  if (target.dataset.action !== "delete-user") {
    return;
  }

  try {
    const id = target.dataset.id;
    if (!id) {
      return;
    }
    const res = await api(`/users/${id}`, { method: "DELETE" });
    await loadUsers();
    log(res);
  } catch (err) {
    log(err.message);
  }
});

setToken("");
setPanelAccess(false);
syncSessionUI();
