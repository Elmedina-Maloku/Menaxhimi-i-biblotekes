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
