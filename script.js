const toggle = document.querySelector(".theme-switch__checkbox");
const img1 = document.getElementById("img1");
const img2 = document.getElementById("img2");

toggle.addEventListener("change", () => {

  if (toggle.checked) {
    img1.classList.remove("active");
    img2.classList.add("active");
    document.body.style.backgroundColor = "#000";
  } else {
    img2.classList.remove("active");
    img1.classList.add("active");
    document.body.style.backgroundColor = "#fafafa";
  }

});