let images = [
  "images/img1.png",
  "images/img2.png",
  "images/img3.png",
  "images/img4.png",
  "images/img5.png"
];

let currentIndex = 0;
let sliderImg = document.getElementById("slider-img");
let imgCounter = document.getElementById("img-counter");
let prevBtn = document.getElementById("prev-btn");
let nextBtn = document.getElementById("next-btn");

let updateImage = () => {
  sliderImg.src = images[currentIndex];
  imgCounter.textContent = "Image " + (currentIndex + 1) + " / " + images.length;
};

let showNext = () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage();
};

let showPrev = () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage();
};

sliderImg.addEventListener("click", showNext);
nextBtn.addEventListener("click", showNext);
prevBtn.addEventListener("click", showPrev);
