const surpriseBtn = document.getElementById('surpriseBtn');
const letter = document.getElementById('letter');
const wishBtn = document.getElementById('wishBtn');
const confetti = document.getElementById('confetti');

surpriseBtn.addEventListener('click', () => {
  letter.classList.toggle('hidden');
  surpriseBtn.textContent = letter.classList.contains('hidden') ? 'Open your surprise 💌' : 'Close your letter 💗';
});

wishBtn.addEventListener('click', () => {
  confetti.textContent = '🎉 ✨ 💖 🎂 🌸 🥳';
  wishBtn.textContent = 'Your wish is on its way! 💫';
});

document.getElementById('photoInput').addEventListener('change', event => {
  const gallery = document.getElementById('gallery');
  gallery.innerHTML = '';
  [...event.target.files].forEach(file => {
    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    img.alt = 'Birthday memory';
    gallery.appendChild(img);
  });
});

document.getElementById('musicInput').addEventListener('change', event => {
  const file = event.target.files[0];
  if (file) {
    const player = document.getElementById('player');
    player.src = URL.createObjectURL(file);
    player.load();
  }
});
