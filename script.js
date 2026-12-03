function showWish() {
  const wish = document.getElementById("wish");

  wish.style.display = "block";

  wish.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  const song = document.querySelector("audio");

  if (song) {
    song.play().catch(() => {
      console.log("Tap the play button to start the song.");
    });
  }
}
