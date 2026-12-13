const fotot = [
  {
    src: "../FOTOT/Librat-foto/foto1.avif",
    mireseardhje: "Welcome to Maison of Books",
    titulli: "Turn the Page. Start Something New.",
    teksti: "A library in your pocket, a story on every page.",
  },

  {
    src: "../FOTOT/Librat-foto/foto2.avif",
    mireseardhje: "New Arrivals",
    titulli: "Fresh Stories Await You.",
    teksti: "Explore the latest titles added to our shelves this month.",
  },

  {
    src: "../FOTOT/Librat-foto/foto3.avif",
    mireseardhje: "Made for Readers",
    titulli: "Find Your Next Favorite Book.",
    teksti: "Browse by genre, save what you love, and read anywhere.",
  },
];
let index = 0;

const foto = document.getElementById("slide-foto");
const mireseardhje = document.getElementById("slide-mireseardhje");
const titulli = document.getElementById("slide-titulli");
const pikat = document.getElementById("pikat");
const teksti = document.getElementById("slide-teksti");

fotot.forEach(function (f, i) {
  const pika = document.createElement("span");
  pika.className = "pika";
  pika.addEventListener("click", function () {
    shfaq(i);
  });
  pikat.appendChild(pika);
});

function shfaq(i) {
  index = (i + fotot.length) % fotot.length;

  foto.src = fotot[index].src;
  mireseardhje.textContent = fotot[index].mireseardhje;
  titulli.textContent = fotot[index].titulli;
  teksti.textContent = fotot[index].teksti;

  document.querySelectorAll(".pika").forEach(function (p, j) {
    p.classList.toggle("aktive", j === index);
  });
}
document.getElementById("pas").addEventListener("click", function () {
  shfaq(index + 1);
});
document.getElementById("para").addEventListener("click", function () {
  shfaq(index - 1);
});
let interval = setInterval(function () {
  shfaq(index + 1);
}, 3000);

const slideshow = document.querySelector(".slideshow");

slideshow.addEventListener("mouseenter", function () {
  clearInterval(interval);
});

slideshow.addEventListener("mouseleave", function () {
  interval = setInterval(function () {
    shfaq(index + 1);
  }, 3000);
});
shfaq(0);
