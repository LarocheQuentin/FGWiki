const prev = document.getElementById('prev');
const next = document.getElementById('next');
const compteur = document.getElementById('compteur');
let index = 0;

function boitesCourantes() {
  const id = location.hash.slice(1);
  const section = document.querySelector('.boite-alphabet[id="' + id + '"]')
      || document.getElementById('A');
  return section.querySelectorAll('.boite-definition');
}

function afficher() {
  const boites = boitesCourantes();

  // masque la boîte précédente et arrête sa vidéo
  const ancienne = document.querySelector('.boite-definition.active');
  if (ancienne) {
    ancienne.classList.remove('active');
    ancienne.querySelector('video')?.pause();
  }

  boites[index].classList.add('active');

  // charge et lance la vidéo affichée, depuis le début
  const video = boites[index].querySelector('video');
  if (video) {
    video.currentTime = 0;
    video.play().catch(() => {}); // lecture interrompue ou refusée
  }

  compteur.textContent = (index + 1) + ' / ' + boites.length;
  prev.disabled = index === 0;
  next.disabled = index === boites.length - 1;
}

function aller(sens) {
  index = Math.min(Math.max(index + sens, 0), boitesCourantes().length - 1);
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