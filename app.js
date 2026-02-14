function selectOption(choice) {
  const result = document.getElementById("result");
  const yesVideo = document.getElementById("yesVideo");
  const noVideo = document.getElementById("noVideo");

  result.textContent = "You selected: " + choice;

  // Hide both first
  yesVideo.style.display = "none";
  noVideo.style.display = "none";

  if (choice === "Yes") {
    yesVideo.style.display = "block";
    yesVideo.src = "https://www.youtube.com/embed/AIoKKQuztVE?autoplay=1&mute=1";
  } else {
    noVideo.style.display = "block";
    noVideo.src = "https://www.youtube.com/embed/rPzqafs13JM?autoplay=1&mute=1";
  }
}

/* Runaway No Button */
const noBtn = document.getElementById("noBtn");
const selector = document.querySelector(".selector");

noBtn.addEventListener("mouseover", () => {

  const maxX = selector.clientWidth - noBtn.offsetWidth - 10;
  const maxY = selector.clientHeight - noBtn.offsetHeight - 120;

  const newX = Math.random() * maxX;
  const newY = Math.random() * maxY;

  noBtn.style.left = newX + "px";
  noBtn.style.top = newY + "px";
});
