const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "login.html";
}

const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`,
};

const logoutBtn = document.getElementById("logoutBtn");
const profileForm = document.getElementById("profileForm");
const statusMsg = document.getElementById("statusMsg");

const changePasswordBtn = document.getElementById("changePasswordBtn");
const deleteAccountBtn = document.getElementById("deleteAccountBtn");

const modal = document.getElementById("passwordModal");
const confirmChangePassword = document.getElementById("confirmChangePassword");
const cancelChangePassword = document.getElementById("cancelChangePassword");

async function loadProfile() {
  try {
    const res = await fetch("http://localhost:5000/api/auth/profile", {
      headers,
    });

    const user = await res.json();

    document.getElementById("avatar").textContent = user.name[0].toUpperCase();
    document.getElementById("userName").textContent = user.name;
    document.getElementById("userEmail").textContent = user.email;

    document.getElementById("profileName").value = user.name;
    document.getElementById("profileAge").value = user.age;
    document.getElementById("profilePhone").value = user.phone;
    document.getElementById("profileEmail").value = user.email;
    document.getElementById("profileAddress").value = user.address;
    document.getElementById("profilePincode").value = user.pincode;
  } catch {
    window.location.href = "login.html";
  }
}

profileForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const updatedData = {
    name: profileForm.profileName.value,
    age: profileForm.profileAge.value,
    phone: profileForm.profilePhone.value,
    address: profileForm.profileAddress.value,
    pincode: profileForm.profilePincode.value,
  };

  const res = await fetch("http://localhost:5000/api/auth/profile", {
    method: "PUT",
    headers,
    body: JSON.stringify(updatedData),
  });

  const result = await res.json();
  statusMsg.textContent = result.message || "Profile updated";
});

logoutBtn.addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "login.html";
});

changePasswordBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

cancelChangePassword.addEventListener("click", () => {
  modal.style.display = "none";
});

confirmChangePassword.addEventListener("click", async () => {
  const payload = {
    oldPassword: document.getElementById("oldPass").value,
    newPassword: document.getElementById("newPass").value,
  };

  const res = await fetch("http://localhost:5000/api/auth/change-password", {
    method: "PUT",
    headers,
    body: JSON.stringify(payload),
  });

  const result = await res.json();
  alert(result.message);
  modal.style.display = "none";
});

deleteAccountBtn.addEventListener("click", async () => {
  const confirmDelete = confirm(
    "Are you sure you want to delete your account?"
  );
  if (!confirmDelete) return;

  await fetch("http://localhost:5000/api/auth/delete", {
    method: "DELETE",
    headers,
  });

  localStorage.clear();
  window.location.href = "index.html";
});

loadProfile();
