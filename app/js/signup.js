//select all elements
const signupForm = document.getElementById("signupForm");
const firstnameInput = document.getElementById("firstname");
const lastNameInput = document.getElementById("lastname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const signupBtn = document.getElementById("signupBtn");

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

signupForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const firstname = firstnameInput.value.trim();
  const lastname = lastNameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const confirmPassword = confirmPasswordInput.value.trim();

  //check empty inputs
  if (!firstname || !lastname || !email || !password || !confirmPassword) {
    alert("please fill in all inputs");
    return;
  }

  //check passwords are same
  if (password !== confirmPassword) {
    alert("Passwords do not match");
    confirmPasswordInput.focus();
    return;
  }

  //retreive data
  let pocketUsers = JSON.parse(localStorage.getItem("pocketUsers")) || [];

  const existUser = pocketUsers.find(function (user) {
    return user.email.toLowerCase() === email.toLowerCase();
  });

  if (existUser) {
    alert("Email already exists!");
    return;
  }

  //create new user object
  const newUser = {
    firstname: firstname,
    lastname: lastname,
    email: email,
    password: password,
  };

  pocketUsers.push(newUser);

  //save the newUser to the localStorage
  localStorage.setItem("pocketUsers", JSON.stringify(pocketUsers));

  //success alert
  alert("Account created successfully");

  //reset the form
  signupForm.reset();

  //direct to login page
  window.location.href = "/app/login/index.html";
});
