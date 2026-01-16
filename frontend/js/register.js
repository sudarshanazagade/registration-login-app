const form = document.getElementById("registerForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value.trim(),
    age: document.getElementById("age").value,
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim(),
    address: document.getElementById("address").value.trim(),
    pincode: document.getElementById("pincode").value.trim(),
    password: document.getElementById("password").value,
  };

  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      msg.textContent = result.message || "Registration failed";
      msg.style.color = "red";
      return;
    }

    localStorage.setItem("registeredEmail", data.email);

    msg.textContent = "Registration successful. Redirecting...";
    msg.style.color = "green";

    setTimeout(() => {
      window.location.href = "login.html";
    }, 800);
  } catch (err) {
    msg.textContent = "Server error. Try again later.";
    msg.style.color = "red";
  }
});
