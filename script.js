function launchBalloons() {
  const container = document.getElementById("balloon-container");

  for (let i = 0; i < 10; i++) {
    let balloon = document.createElement("div");
    balloon.classList.add("balloon");

    // random position
    balloon.style.left = Math.random() * window.innerWidth + "px";

    // random color
    balloon.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;

    container.appendChild(balloon);

    // remove after animation
    setTimeout(() => {
      balloon.remove();
    }, 4000);
  }
}