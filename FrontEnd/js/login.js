const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.querySelector("#username").value;
  const password = document.querySelector("#password").value;

  if (username === "") {
    alert("Shkruaj username-in!");
  } else if (password.length < 8) {
    alert("Password duhet të ketë së paku 8 karaktere!");
  } else if (!/[A-Z]/.test(password)) {
    alert("Password duhet të ketë një shkronjë të madhe!");
  } else {
    alert("Mirë se erdhe në Maison of Books!");
    window.location.href = "books.html";
  }
});

function showPass() {
  const pass = document.querySelector("#password");

  if (pass.type === "password") {
    pass.type = "text";
  } else {
    pass.type = "password";
  }
}
