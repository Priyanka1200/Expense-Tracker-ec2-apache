// DOM Elements
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const expenseForm = document.getElementById("expenseForm");
const logoutBtn = document.getElementById("logoutBtn");
const monthFilter = document.getElementById("monthFilter");
const clearFilterBtn = document.getElementById("clearFilterBtn");
const expenseTableBody = document.getElementById("expenseTableBody");
const monthlyTotalEl = document.getElementById("monthlyTotal");
const welcomeText = document.getElementById("welcomeText");

// Helper functions for localStorage
function getUsers() {
  return JSON.parse(localStorage.getItem("cel_users") || "[]");
}

function saveUsers(users) {
  localStorage.setItem("cel_users", JSON.stringify(users));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("cel_currentUser"));
}

function setCurrentUser(user) {
  localStorage.setItem("cel_currentUser", JSON.stringify(user));
}

function clearCurrentUser() {
  localStorage.removeItem("cel_currentUser");
}

function getExpensesForUser(email) {
  return JSON.parse(localStorage.getItem(`cel_expenses_${email}`) || "[]");
}

function saveExpensesForUser(email, expenses) {
  localStorage.setItem(`cel_expenses_${email}`, JSON.stringify(expenses));
}

// Show dashboard (on login)
function showDashboard() {
  const user = getCurrentUser();
  if (!user) return;

  welcomeText.textContent = `Welcome, ${user.name}`;
  // Hide login/signup and show dashboard
  document.getElementById("authSection").classList.add("hidden");
  document.getElementById("dashboardSection").classList.remove("hidden");
  logoutBtn.classList.remove("hidden");

  loadExpenses();
}

// Show login/signup page (on logout)
function showAuth() {
  document.getElementById("dashboardSection").classList.add("hidden");
  document.getElementById("authSection").classList.remove("hidden");
  logoutBtn.classList.add("hidden");
}

// Load expenses and display in table
function loadExpenses() {
  const user = getCurrentUser();
  if (!user) return;

  const allExpenses = getExpensesForUser(user.email);
  let filteredExpenses = allExpenses;
  const filterValue = monthFilter.value; // format: "yyyy-mm"

  if (filterValue) {
    const [year, month] = filterValue.split("-");
    filteredExpenses = allExpenses.filter((exp) => {
      const expDate = new Date(exp.date);
      return expDate.getFullYear() === Number(year) && expDate.getMonth() === Number(month) - 1;
    });
  }

  expenseTableBody.innerHTML = "";
  let total = 0;

  filteredExpenses.forEach((exp) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${exp.date}</td>
      <td>${exp.category}</td>
      <td>${exp.amount.toFixed(2)}</td>
    `;
    expenseTableBody.appendChild(tr);
    total += exp.amount;
  });

  monthlyTotalEl.textContent = total.toFixed(2);
}

// Event listener for login form
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value.trim();

    const users = getUsers();
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      alert("Invalid email or password.");
      return;
    }

    setCurrentUser(user);
    window.location.href = "dashboard.html"; // Redirect to dashboard page
  });
}

// Event listener for signup form
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value.trim();

    if (!name || !email || !password) {
      alert("Please fill all signup fields.");
      return;
    }

    const users = getUsers();
    const existing = users.find((u) => u.email === email);
    if (existing) {
      alert("User already exists. Please login.");
      return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    saveUsers(users);

    alert("Signup successful! You can now login.");
    window.location.href = "index.html"; // Redirect to login page
  });
}

// Event listener for logout button
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    clearCurrentUser();
    window.location.href = "index.html"; // Redirect back to login page
  });
}

// Event listener for expense form
if (expenseForm) {
  expenseForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) {
      alert("Please login again.");
      return;
    }

    const date = document.getElementById("expenseDate").value;
    const category = document.getElementById("expenseCategory").value.trim();
    const amount = parseFloat(document.getElementById("expenseAmount").value);

    if (!date || !category || !amount) {
      alert("Please fill all expense fields.");
      return;
    }

    const expenses = getExpensesForUser(user.email);
    expenses.push({ date, category, amount });
    saveExpensesForUser(user.email, expenses);

    expenseForm.reset();
    loadExpenses(); // refresh table
  });
}

// Event listener for month filter
if (monthFilter) {
  monthFilter.addEventListener("change", loadExpenses);
}

// Event listener for clearing month filter
if (clearFilterBtn) {
  clearFilterBtn.addEventListener("click", () => {
    monthFilter.value = "";
    loadExpenses();
  });
}

// On page load, check if user is logged in (and show correct page)
window.addEventListener("DOMContentLoaded", () => {
  const user = getCurrentUser();
  if (user) {
    showDashboard();
  } else {
    showAuth();
  }
});
