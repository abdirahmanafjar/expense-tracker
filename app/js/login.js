//select elements
const loginForm = document.getElementById("loginform");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const signInBtn = document.getElementById("signinbtn");

//THEME TOGGLE
const themetoggle = document.getElementById("themeToggle");
const themeIcon = themetoggle.querySelector("i");

themetoggle.addEventListener("click", function () {
  const currentTheme = document.documentElement.dataset.theme;

  const newTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = newTheme;

  localStorage.setItem("pocketTheme", newTheme);

  if (newTheme === "dark") {
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  } else {
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
  }
});

const savedTheme = localStorage.getItem("pocketTheme") || "light";
document.documentElement.dataset.theme = savedTheme;

if (savedTheme === "dark") {
  themeIcon.classList.remove("fa-moon");
  themeIcon.classList.add("fa-sun");
} else {
  themeIcon.classList.remove("fa-sun");
  themeIcon.classList.add("fa-moon");
}

//form
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    alert("please fill all inputs");
    return;
  }

  const savedPocketUser = JSON.parse(localStorage.getItem("pocketUsers")) || [];

  const loginUser = savedPocketUser.find(function (user) {
    return user.email.toLowerCase() === email.toLowerCase();
  });

  //check if user exist

  if (!loginUser) {
    alert("Account not found. please create Account! ");
    return;
  }

  //check if passwords are same
  if (loginUser.password !== password) {
    alert("Incorrect password! please try again");
    passwordInput.focus();
    return;
  }

  //Successful Login message
  alert("login Successful. Welcome back");

  //save login user (without the password)
  const sessionUser = {
    firstname: loginUser.firstname,
    lastname: loginUser.lastname,
    email: loginUser.email,
  };

  //save login user
  localStorage.setItem("loggedInUser", JSON.stringify(sessionUser) || []);

  //direct to dashboard
  window.location.href = "/index.html";
});
