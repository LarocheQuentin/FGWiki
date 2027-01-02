const prev = document.getElementById('prev');
const next = document.getElementById('next');
const compteur = document.getElementById('compteur');
let index = 0;

function sectionCourante() {
  const id = location.hash.slice(1) || 'A';
  return document.querySelector('.boite-alphabet[id="' + id + '"]')
      || document.getElementById('A');
}

function afficher() {
  const boites = sectionCourante().querySelectorAll('.boite-definition');
  index = Math.min(index, boites.length - 1);

  document.querySelectorAll('.boite-definition.active')
    .forEach(b => b.classList.remove('active'));

  // met en pause toutes les vidéos
  document.querySelectorAll('.boite-definition video').forEach(v => v.pause());

  boites[index].classList.add('active');

  // lance la vidéo de la box affichée, depuis le début
  const video = boites[index].querySelector('video');
  if (video) {
    video.currentTime = 0;
    video.play();
  }

  compteur.textContent = (index + 1) + ' / ' + boites.length;
  prev.disabled = index === 0;
  next.disabled = index === boites.length - 1;
}

function aller(sens) {
  const total = sectionCourante().querySelectorAll('.boite-definition').length;
  index = Math.min(Math.max(index + sens, 0), total - 1);
  afficher();
}

prev.addEventListener('click', () => aller(-1));
next.addEventListener('click', () => aller(1));

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') aller(-1);
  if (e.key === 'ArrowRight') aller(1);
});

window.addEventListener('hashchange', () => {
  index = 0;
  afficher();
});

afficher();