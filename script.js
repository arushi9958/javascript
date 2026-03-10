// ---------- LOGIN ----------
function login() {
  let email = document.getElementById("loginEmail").value;
  let pass = document.getElementById("loginPassword").value;
  let user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    showMsg("No account found. Please register.");
    return;
  }

  if (email === user.email && pass === user.password) {
    window.location.href = "dashboard.html";
  } else {
    showMsg("Invalid email or password");
  }
}

function showMsg(text) {
  document.getElementById("loginMsg").innerText = text;
}

// ---------- REGISTER ----------
function register() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  localStorage.setItem("user", JSON.stringify({ name, email, password }));
  alert("Registration successful!");
  window.location.href = "dashboard.html";
}

function showRegister() {
  document.getElementById("registerForm").style.display = "block";
}

// ---------- LOGOUT ----------
function logout() {
  window.location.href = "index.html";
}

// ---------- DARK MODE ----------
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

// ---------- ATTENDANCE ----------
let attendanceData = JSON.parse(localStorage.getItem("attendance")) || [];

function markAttendance(status) {
  let day = new Date().getDate();
  attendanceData.push({ day, status });
  localStorage.setItem("attendance", JSON.stringify(attendanceData));
  generateCalendar();
  updateStats();
  alert("Attendance marked!");
}

function generateCalendar() {
  let calendar = document.getElementById("calendar");
  if (!calendar) return;

  calendar.innerHTML = "";

  for (let i = 1; i <= 30; i++) {
    let div = document.createElement("div");
    div.classList.add("day");
    div.innerText = i;

    let record = attendanceData.find((a) => a.day === i);
    if (record) {
      div.classList.add(record.status);
    }
    calendar.appendChild(div);
  }
}

function updateStats() {
  let present = attendanceData.filter((a) => a.status === "present").length;
  let absent = attendanceData.filter((a) => a.status === "absent").length;

  if (document.getElementById("presentCount"))
    document.getElementById("presentCount").innerText = present;

  if (document.getElementById("absentCount"))
    document.getElementById("absentCount").innerText = absent;
}

// ---------- PROFILE ----------
function updateProfile() {
  let name = document.getElementById("editName").value;
  let email = document.getElementById("editEmail").value;
  let user = JSON.parse(localStorage.getItem("user"));

  user.name = name;
  user.email = email;

  localStorage.setItem("user", JSON.stringify(user));
  alert("Profile updated!");
}

function loadProfile() {
  let user = JSON.parse(localStorage.getItem("user"));
  if (!user) return;

  if (document.getElementById("editName"))
    document.getElementById("editName").value = user.name;

  if (document.getElementById("editEmail"))
    document.getElementById("editEmail").value = user.email;
}

// ---------- LOAD ----------
generateCalendar();
updateStats();
loadProfile();
function uploadImage(event) {
  let file = event.target.files[0];
  let reader = new FileReader();

  reader.onload = function () {
    let user = JSON.parse(localStorage.getItem("user"));
    user.photo = reader.result;
    localStorage.setItem("user", JSON.stringify(user));
    loadProfile();
    loadNavbarUser();
  };

  reader.readAsDataURL(file);
}
function loadNavbarUser() {
  let user = JSON.parse(localStorage.getItem("user"));
  if (!user) return;

  if (document.getElementById("welcomeUser"))
    document.getElementById("welcomeUser").innerText = user.name;

  if (document.getElementById("navAvatar"))
    document.getElementById("navAvatar").src =
      user.photo || "https://i.imgur.com/HeIi0wU.png";
}
function loadProfile() {
  let user = JSON.parse(localStorage.getItem("user"));
  if (!user) return;

  if (document.getElementById("editName"))
    document.getElementById("editName").value = user.name;

  if (document.getElementById("editEmail"))
    document.getElementById("editEmail").value = user.email;

  if (document.getElementById("profilePreview"))
    document.getElementById("profilePreview").src =
      user.photo || "https://i.imgur.com/HeIi0wU.png";
}
function applyLeave() {
  let date = document.getElementById("leaveDate").value;
  let reason = document.getElementById("leaveReason").value;

  let leaves = JSON.parse(localStorage.getItem("leaves")) || [];
  leaves.push({ date, reason });

  localStorage.setItem("leaves", JSON.stringify(leaves));
  alert("Leave applied successfully!");
}
generateCalendar();
updateStats();
loadProfile();
loadNavbarUser();
