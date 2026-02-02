// Select Elements
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

const video = document.getElementById("valentineVideo");
const videoSource = document.getElementById("videoSource");

// Move NO button randomly
function moveButtonRandomly(btn) {
  btn.style.position = "absolute";

  let x = Math.random() * (window.innerWidth - btn.offsetWidth);
  let y = Math.random() * (window.innerHeight - btn.offsetHeight);

  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
}

// NO button escapes
noBtn.addEventListener("mouseenter", () => {
  moveButtonRandomly(noBtn);
});

noBtn.addEventListener("click", () => {
  moveButtonRandomly(noBtn);
});

// YES button changes video
yesBtn.addEventListener("click", () => {

  // Show message
  message.textContent = "Yayyy 💖 YOU ARE MY VALENTINE 😍";

  // Change video source to second video
  videoSource.src = "./sport-running.mp4";

  // Reload video player
  video.load();
  video.play();

  // Hide buttons
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
});
