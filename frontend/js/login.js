const form = document.getElementById("loginForm");
const error = document.getElementById("error");
const emailInput = document.getElementById("loginEmail");

const savedEmail = localStorage.getItem("registeredEmail");
if (savedEmail) {
  emailInput.value = savedEmail;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const credentials = {
    email: emailInput.value.trim(),
    password: document.getElementById("loginPassword").value,
  };

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    const result = await res.json();

    if (!res.ok) {
      error.textContent = result.message || "Invalid login credentials";
      return;
    }

    localStorage.setItem("token", result.token);

    window.location.href = "dashboard.html";
  } catch (err) {
    error.textContent = "Server error. Please try again.";
  }
});
