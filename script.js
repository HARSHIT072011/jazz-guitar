// Fade reveal
const fades = document.querySelectorAll(".fade");

const revealFades = () => {
  fades.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 50) {
      el.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealFades);
window.addEventListener("load", revealFades);

// Popup functions
function openPopup() {
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}
