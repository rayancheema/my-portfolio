const t = document.getElementById("t");
const w = ["Coder", "Designer", "Creator"
  
];
let i = 0, j = 0, del = false;
setInterval(() => {
  const s = w[i];
  j += del ? -1 : 1;
  t.textContent = s.slice(0, j);
  if (j == s.length) del = true;
  if (j == 0) { del = false; i = (i + 1) % w.length; }
}, 250);


// Get the modal
var modal = document.getElementById("myModal");

// Get the button that opens the modal
var btn = document.getElementById("myBtn");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close")[0];

// When the user clicks the button, open the modal 
btn.onclick = function () {
  modal.style.display = "block";
}

// When the user clicks on <span> (x), close the modal
span.onclick = function () {
  modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}


const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");
const thumbnails = document.querySelectorAll(".gallery-thumbnail");
const closeButton = document.querySelector(".close-modal");

thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener("click", () => {
    imageModal.style.display = "block";
    modalImage.src = thumbnail.src;
    modalCaption.textContent = thumbnail.alt;
  });
});

closeButton.addEventListener("click", () => {
  imageModal.style.display = "none";
});

imageModal.addEventListener("click", (event) => {
  if (event.target === imageModal) {
    imageModal.style.display = "none";
  }
});
