const form = document.getElementById("loginForm");

const email = document.getElementById("email");
const password = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMessage = document.getElementById("successMessage");

const bar1 = document.getElementById("bar1");
const bar2 = document.getElementById("bar2");
const bar3 = document.getElementById("bar3");

function checkPasswordStrength() {

  bar1.className = "bar";
  bar2.className = "bar";
  bar3.className = "bar";

  if (password.value.length > 0) {
    bar1.classList.add("weak");
  }

  if (password.value.length >= 6) {
    bar2.classList.add("medium");
  }

  if (password.value.length >= 8) {
    bar3.classList.add("strong");
  }
}

password.addEventListener("input", checkPasswordStrength);

form.addEventListener("submit", function(event) {

  event.preventDefault();

  emailError.textContent = "";
  passwordError.textContent = "";

  successMessage.style.display = "none";

  let isValid = true;

  if (!email.value.includes("@") || !email.value.endsWith(".com")) {
  emailError.textContent =
    "Email must include @ and end with .com";
  isValid = false;
  }

  const passwordPattern =
/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

if (!passwordPattern.test(password.value)) {

  passwordError.textContent =
  "Password must contain letters, numbers, symbols, and at least 8 characters.";

  isValid = false;
}

  if (isValid) {
    successMessage.style.display = "block";
  }
});
