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
const forma = document.getElementById("loginForm");

forma.addEventListener("submit", function (e) {
  e.preventDefault();

  const emri = document.getElementById("username").value.trim();
  const fjalekalimi = document.getElementById("password").value.trim();

  document.getElementById("gabim-username").textContent = "";
  document.getElementById("gabim-password").textContent = "";
  document.getElementById("sukses").textContent = "";

  let kaGabime = false;

  if (!/^[A-Za-z][A-Za-z0-9_]{2,}$/.test(emri)) {
    document.getElementById("gabim-username").textContent =
      "Username must start with a letter and at least 3 characters(letters,numbers or _)";
    kaGabime = true;
  }
  if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(fjalekalimi)) {
    document.getElementById("gabim-password").textContent =
      "At least 8 characters,with letters and numbers";
    kaGabime = true;
  }
  if (!kaGabime) {
    document.getElementById("sukses").textContent = "Logged in successfuly!";
    forma.reset();

    setTimeout(function () {
      window.location.href = "books.html";
    }, 2000);
  }
});
