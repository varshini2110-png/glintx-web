/* ================= LOGIN ================= */

function login() {
  const user = document.getElementById("loginUser").value;
  const pass = document.getElementById("loginPass").value;

  if (user === "" || pass === "") {
    alert("Please enter username and password");
    return;
  }

  localStorage.setItem("user", user);
  window.location.href = "dashboard.html";
}


/* ================= SIGNUP ================= */

function signup() {
  const user = document.getElementById("signupUser").value;
  const email = document.getElementById("signupEmail").value;
  const pass = document.getElementById("signupPass").value;

  if (user === "" || email === "" || pass === "") {
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem("user", user);
  localStorage.setItem("email", email);

  window.location.href = "dashboard.html";
}


/* ================= LOAD USERNAME ================= */

window.onload = function () {
  const user = localStorage.getItem("user");
  const display = document.getElementById("usernameDisplay");

  if (display && user) {
    display.innerText = "Hi " + user;
  }
};


/* ================= NAVIGATION ================= */

function goDashboard() {
  window.location.href = "dashboard.html";
}

function goLevels() {
  window.location.href = "levels.html";
}

function goBeginner() {
  window.location.href = "beginner.html";
}

function goIntermediate() {
  window.location.href = "intermediate.html";
}

function goExpert() {
  window.location.href = "expert.html";
}

function goSettings() {
  window.location.href = "settings.html";
}

function goNotifications() {
  window.location.href = "notifications.html";
}


/* ================= LOGOUT ================= */

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}


/* ================= SIMPLE CHAT (Optional inside level pages) ================= */

function sendMessage() {
  const input = document.getElementById("userInput");
  const chatBox = document.getElementById("chatBox");

  if (!input || !chatBox) return;

  if (input.value.trim() === "") return;

  chatBox.innerHTML +=
    "<p><b>You:</b> " + input.value + "</p>" +
    "<p><b>AI:</b> Keep learning and building projects 🚀</p>";

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}
function goProfile(){
  window.location.href="profile.html";
}

function editProfile(){
  alert("Edit profile feature coming soon.");
}
function toggleMenu(){
  let menu = document.getElementById("dropdownMenu");
  if(menu.style.display === "block"){
    menu.style.display = "none";
  }else{
    menu.style.display = "block";
  }
}

function goNotifications(){
  window.location.href="notifications.html";
}

function logout(){
  localStorage.clear();
  window.location.href="login.html";
}
function createAccount(){

    let name = document.getElementById("fullName").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(name === "" || email === "" || password === ""){
        alert("Fill all fields");
        return;
    }

    localStorage.setItem("fullName", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    alert("Account Created Successfully!");

    window.location.href = "dashboard.html";
}