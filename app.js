const prompts = [
  'Sandra da izabere pesmu za jedan spor ples sa Markom.',
  'Marko da kaže Sandri tri stvari koje ga privlače kod nje.',
  'Sandra da šapne Marku kompliment koji joj je malo stidljivo da kaže naglas.',
  'Marko da pozove Sandru na poljubac — samo ako oboje žele.',
  'Sandra da izabere gde Marko želi nežnu masažu ramena, uz prethodno pitanje.',
  'Marko da smisli Sandri kratku, romantičnu zdravicu.',
  'Sandra da odabere pesmu koja najbolje opisuje njihovu hemiju.',
  'Marko da Sandri uputi svoj najzavodljiviji osmeh punih deset sekundi.',
  'Sandra da predloži jedno nežno iznenađenje za kasnije.',
  'Marko da Sandri kaže koji joj detalj danas posebno lepo stoji.',
  'Sandra da Marku postavi jedno flertujuće pitanje po svom izboru.',
  'Marko da Sandri ponudi ruku i pozove je na improvizovani ples.',
  'Sandra da izabere kompliment koji Marko treba da joj ponovi gledajući je u oči.',
  'Marko da pita Sandru kakav joj poljubac najviše prija — bez pritiska.',
  'Sandra da odabere romantični film ili pesmu za zajednički trenutak.',
  'Marko da Sandri šapne šta bi voleo da rade na sledećem sastanku.',
  'Sandra da smisli nežan nadimak za Marka za ostatak večeri.',
  'Marko da Sandri ponudi zagrljaj ili poljubac — ona bira.',
  'Sandra i Marko da se gledaju u oči i razmene po jedan iskren kompliment.',
  'Sandra i Marko da zajedno izaberu svoj sledeći romantični korak.'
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
