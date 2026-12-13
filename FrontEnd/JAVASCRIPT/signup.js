let eyeicon = document.getElementById("eyeicon");
let password = document.getElementById("password");

eyeicon.onclick = function () {
  if (password.type === "password") {
    password.type = "text";
    eyeicon.src = "../FOTOT/eye.png";
  } else {
    password.type = "password";
    eyeicon.src = "../FOTOT/eye-slash.png";
  }
};

let eyeicon2 = document.getElementById("eyeicon2");
let confirmPassword = document.getElementById("confirmPassword");

eyeicon2.onclick = function () {
  if (confirmPassword.type === "password") {
    confirmPassword.type = "text";
    eyeicon2.src = "../FOTOT/eye.png";
  } else {
    confirmPassword.type = "password";
    eyeicon2.src = "../FOTOT/eye-slash.png";
  }
};
const forma = document.getElementById("signupForm");

forma.addEventListener("submit", function (e) {
  e.preventDefault();

  const emri = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const fjalekalimi = document.getElementById("password").value.trim();
  const konfirmimi = document.getElementById("confirmPassword").value.trim();
  const ditelindja = document.getElementById("birthday").value;
  const gjinia = document.querySelector('input[name="gender"]:checked');
  const qyteti = document.getElementById("city").value;
  const interesat = document.querySelectorAll(
    'input[name="interests"]:checked',
  );
  const roli = document.querySelector('input[name="role"]:checked');
  const kushtet = document.getElementById("terms").checked;

  document.getElementById("gabim-username").textContent = "";
  document.getElementById("gabim-email").textContent = "";
  document.getElementById("gabim-password").textContent = "";
  document.getElementById("gabim-confirm").textContent = "";
  document.getElementById("gabim-birthday").textContent = "";
  document.getElementById("gabim-gender").textContent = "";
  document.getElementById("gabim-city").textContent = "";
  document.getElementById("gabim-interests").textContent = "";
  document.getElementById("gabim-role").textContent = "";
  document.getElementById("gabim-terms").textContent = "";
  document.getElementById("sukses").textContent = "";

  let kaGabime = false;

  if (!/^[A-Za-z][A-Za-z0-9_]{2,}$/.test(emri)) {
    document.getElementById("gabim-username").textContent =
      "Username must start with a letter and at least 3 characters(letters,numbers or _)";
    kaGabime = true;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("gabim-email").textContent = "Not a valid email";
    kaGabime = true;
  }
  if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(fjalekalimi)) {
    document.getElementById("gabim-password").textContent =
      "At least 8 characters,with letters and numbers";
    kaGabime = true;
  }
  if (konfirmimi === "" || konfirmimi !== fjalekalimi) {
    document.getElementById("gabim-confirm").textContent =
      "Passwords do not match";
    kaGabime = true;
  }
  if (ditelindja === "" || new Date(ditelindja) > new Date()) {
    document.getElementById("gabim-birthday").textContent =
      "Please choose a valid birthday";
    kaGabime = true;
  }
  if (!gjinia) {
    document.getElementById("gabim-gender").textContent =
      "Please choose your gender";
    kaGabime = true;
  }
  if (qyteti === "") {
    document.getElementById("gabim-city").textContent = "Please choose a city";
    kaGabime = true;
  }
  if (interesat.length === 0) {
    document.getElementById("gabim-interests").textContent =
      "Choose at least one interest";
    kaGabime = true;
  }
  if (!roli) {
    document.getElementById("gabim-role").textContent =
      "Please choose your role";
    kaGabime = true;
  }
  if (!kushtet) {
    document.getElementById("gabim-terms").textContent =
      "You must accept the terms of use";
    kaGabime = true;
  }
  if (!kaGabime) {
    document.getElementById("sukses").textContent =
      "Account created successfully!";
    forma.reset();

    setTimeout(function () {
      window.location.href = "homepage.html";
    }, 2000);
  }
});
