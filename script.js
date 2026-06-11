function throwConfetti() {
  for (let i = 0; i < 140; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor = randomColor();
    confetti.style.animationDuration = Math.random() * 3 + 2 + "s";

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 5000);
  }

  document.getElementById("hiddenMessage").style.display = "block";
}

function randomColor() {
  const colors = ["#ffd84d", "#8ecbff", "#ffffff", "#2f80ed"];
  return colors[Math.floor(Math.random() * colors.length)];
}


const cards = document.querySelectorAll(".flip-card");

cards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
});