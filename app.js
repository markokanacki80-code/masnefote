const prompts = [
  'Marko da Sandri poliže picu — samo ako ona to želi.',
  'Sandra da Marku drka kitu — samo ako on na to pristane.',
  'Sandra da skine veš pred Markom — samo ako joj je prijatno.',
  'Marko da se skine za Sandru, a ona odlučuje da li želi da nastavi.',
  'Marko da Sandri pruži oralno zadovoljstvo — uz njen jasan pristanak.',
  'Sandra da Marku pruži oralno zadovoljstvo — uz njegov jasan pristanak.',
  'Sandra da Marku šapne tačno šta želi da joj radi večeras.',
  'Marko da Sandri kaže koju fantaziju želi da ostvare — ako je i ona za.',
  'Sandra da sedne Marku u krilo i poljubi ga — ako oboma prija.',
  'Marko da poljubi Sandri grudi — samo uz njeno „da”.',
  'Sandra da Marku skine pantalone — ako mu je to okej.',
  'Marko da Sandri skine veš — samo ako ona želi.',
  'Sandra i Marko da se zadovolje jedno pred drugim — samo uz obostrani pristanak.',
  'Marko da Sandri pokaže rukama šta bi voleo da joj radi — bez dodira dok ona ne kaže „da”.',
  'Sandra da Marku pokaže kako voli da je dodiruje — ona vodi, on prati.',
  'Marko da Sandri pruži masažu koja može da se pretvori u nešto mnogo bezobraznije — samo ako oboje žele.',
  'Sandra da Marku kaže gde želi da je poljubi sledeće — ili da preskoči.',
  'Marko da Sandri šapne najprljaviju stvar koju bi voleo da joj uradi — ona odlučuje da li pristaje.',
  'Sandra da Marku kaže šta bi volela da mu uradi — a on bira da li mu prija.',
  'Sandra i Marko da zajedno izaberu jednu seksualnu fantaziju za večeras — samo ako oboma prija.'
];

const canvas = document.querySelector('#wheel');
const ctx = canvas.getContext('2d');
const spinButton = document.querySelector('#spin-button');
const againButton = document.querySelector('#spin-again');
const gate = document.querySelector('#age-gate');
const result = document.querySelector('#result');
const resultText = document.querySelector('#result-text');
const status = document.querySelector('#status');
const colors = ['#d95581', '#70466f', '#d99972', '#513b68', '#b95c78', '#806090', '#bd795e', '#614a72', '#d06c8b', '#8e5a80'];
const slice = (Math.PI * 2) / prompts.length;
let rotation = 0;
let spinning = false;

function drawWheel() {
  const center = canvas.width / 2;
  const radius = center - 10;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(center, center);
  ctx.rotate(rotation);
  for (let i = 0; i < prompts.length; i += 1) {
    const start = i * slice - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, start, start + slice);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    ctx.strokeStyle = '#fff8f180';
    ctx.lineWidth = 2;
    ctx.stroke();
    const mid = start + slice / 2;
    ctx.save();
    ctx.rotate(mid);
    ctx.translate(radius * 0.79, 0);
    ctx.fillStyle = '#fff8f1';
    ctx.font = '600 16px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1).padStart(2, '0'), 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function spin() {
  if (spinning) return;
  spinning = true;
  spinButton.disabled = true;
  againButton.disabled = true;
  result.hidden = true;
  status.textContent = 'Točak se vrti…';

  const random = new Uint32Array(1);
  window.crypto.getRandomValues(random);
  const winner = random[0] % prompts.length;
  const startRotation = rotation;
  const normalized = ((rotation % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  const targetAngle = ((Math.PI * 2) - ((winner + 0.5) * slice)) % (Math.PI * 2);
  const extra = (targetAngle - normalized + Math.PI * 2) % (Math.PI * 2);
  const finalRotation = rotation + Math.PI * 2 * 6 + extra;
  const startedAt = performance.now();
  const duration = 4800;

  function frame(now) {
    const progress = Math.min((now - startedAt) / duration, 1);
    const eased = 1 - ((1 - progress) ** 4);
    rotation = startRotation + (finalRotation - startRotation) * eased;
    drawWheel();
    if (progress < 1) {
      requestAnimationFrame(frame);
      return;
    }
    rotation = finalRotation;
    drawWheel();
    resultText.textContent = prompts[winner];
    result.hidden = false;
    status.textContent = 'Vaš trenutak — samo ono što oboma prija.';
    spinButton.disabled = false;
    againButton.disabled = false;
    spinning = false;
  }
  requestAnimationFrame(frame);
}

spinButton.addEventListener('click', spin);
againButton.addEventListener('click', spin);
document.querySelector('#confirm-adults').addEventListener('click', () => {
  gate.hidden = true;
  spinButton.focus();
});
drawWheel();
