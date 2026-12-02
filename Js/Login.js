const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const passwordToggle = document.getElementById("password-toggle");
const loginMessage = document.getElementById("loginMessage");
const loginButton = document.getElementById("loginButton");
const passwordToggleIcon = passwordToggle.querySelector("i");

passwordToggle.addEventListener("click", function () {
  const isPasswordHidden = passwordInput.type === "password";
  if (isPasswordHidden) {
    passwordInput.type = "text";
    passwordToggleIcon.classList.remove("bi-eye");
    passwordToggleIcon.classList.add("bi-eye-slash");
    passwordToggle.setAttribute("aria-label", "Hide password");
  } else {
    passwordInput.type = "password";
    passwordToggleIcon.classList.remove("bi-eye-slash");
    passwordToggleIcon.classList.add("bi-eye");
    passwordToggle.setAttribute("aria-label", "show password");
  }
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (email === "" || password === "") {
    loginMessage.textContent = "Please Enter both Your Email and Password";
    return;
  }

  if (!emailInput.validity.valid) {
    loginMessage.textContent = "Please Enter a valid Email Address";
    return;
  }

  const userSession = {
    email: email,
    loggedIn: true,
  };

  localStorage.setItem("houseBillUsers", JSON.stringify(userSession));

  loginMessage.textContent = "Login Successful. Redirecting";
  window.location.replace("pages/Dashboard.html");
});
