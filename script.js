const intro = document.getElementById('codeIntro');
const startButton = document.getElementById('startButton');
const experience = document.getElementById('experience');
const stageButtons = [...document.querySelectorAll('.stage')];
const title = document.getElementById('mainTitle');
const subtitle = document.getElementById('subtitle');
const eyebrow = document.getElementById('eyebrow');
const floatingWord = document.getElementById('floatingWord');
const loveCount = document.getElementById('loveCount');
const soundToggle = document.getElementById('soundToggle');
const revealLove = document.getElementById('revealLove');
const finalMessage = document.getElementById('finalMessage');

const stageContent = [
  {title:'Minglab so‘z bilan<br>“men seni sevaman”', subtitle:'Har bir tuyg‘u kichik bir g‘unchadan boshlanadi.', eyebrow:'01 / g‘uncha', count:'11,347'},
  {title:'Har bir tuyg‘uning<br>o‘z ildizi bor', subtitle:'Ba’zan mehr sekin o‘sadi, ammo chuqur ildiz otadi.', eyebrow:'02 / poya', count:'15,834'},
  {title:'Go‘zallik sabr bilan<br>gullaydi', subtitle:'Qalbdagi eng chiroyli hislar ham asta ochiladi.', eyebrow:'03 / gullash', count:'19,635'},
  {title:'Bir gulda mingta<br>ma’no yashiringan', subtitle:'Bu gulning har bir yaprog‘ida bir tilak bor.', eyebrow:'04 / o‘qish', count:'20,000'},
  {title:'Sening tilaging —<br>mening eng go‘zal mo‘jizam', subtitle:'Har bir yaproq qalbdagi bir tuyg‘uni ifodalaydi.', eyebrow:'05 / sevgi', count:'20,000'}
];

const loveInLanguages = [
  ['Sizni yaxshi ko‘raman, oyijon', 'O‘zbekcha'],
  ['사랑해요, 어머니', 'Koreyscha'],
  ['أحبكِ يا أمي', 'Arabcha'],
  ['お母さん、大好きです', 'Yaponcha'],
  ['妈妈，我爱您', 'Xitoycha'],
  ['Te quiero, mamá', 'Ispancha'],
  ['Je vous aime, maman', 'Fransuzcha'],
  ['I love you, Mom', 'Inglizcha'],
  ['Ich liebe dich, Mama', 'Nemischa'],
  ['Я люблю вас, мама', 'Ruscha'],
  ['Seni seviyorum anneciğim', 'Turkcha'],
  ['Ti voglio bene, mamma', 'Italyancha'],
  ['Eu te amo, mãe', 'Portugalcha'],
  ['Я люблю тебе, мамо', 'Ukraincha'],
  ['Kocham cię, mamo', 'Polyakcha'],
  ['Miluji tě, maminko', 'Chexcha'],
  ['माँ, मैं आपसे प्यार करता हूँ', 'Hindcha'],
  ['Mahal kita, Nanay', 'Filippincha'],
  ['Nakupenda, mama', 'Suaxilicha'],
  ['Mən sizi sevirəm, ana', 'Ozarbayjoncha'],
  ['Мен сізді жақсы көремін, анашым', 'Qozoqcha'],
  ['Ман шуморо дӯст медорам, модар', 'Tojikcha']
];

let currentStage = 0;
let languageIndex = 0;
let languageTimer = null;
let audioContext = null;
let masterGain = null;
let musicTimer = null;
let musicOn = false;
let noteIndex = 0;

// Original, gentle ambient melody made with Web Audio (no external/copyrighted song).
const melody = [523.25,659.25,783.99,659.25,587.33,659.25,698.46,587.33,
                523.25,587.33,659.25,783.99,698.46,659.25,587.33,523.25];
const bass = [130.81,174.61,196.00,146.83];

function setStage(index) {
  currentStage = Math.max(0, Math.min(4, index));
  experience.dataset.stage = currentStage;
  const data = stageContent[currentStage];
  title.innerHTML = data.title;
  subtitle.textContent = data.subtitle;
  eyebrow.textContent = data.eyebrow;
  loveCount.textContent = data.count;
  finalMessage.classList.remove('visible');
  finalMessage.textContent = '';
  revealLove.textContent = 'Oxirgi xabarni ochish ✦';
  stageButtons.forEach((button, i) => button.classList.toggle('active', i === currentStage));
  startLanguageCycle();
}

stageButtons.forEach(button => button.addEventListener('click', () => setStage(Number(button.dataset.stage))));

startButton.addEventListener('click', async () => {
  intro.classList.add('hide');
  experience.classList.add('show');
  experience.setAttribute('aria-hidden', 'false');
  setStage(0);
  createParticles();
  await startMusic();
});

function startLanguageCycle() {
  stopLanguageCycle();
  const showNext = () => {
    const item = loveInLanguages[languageIndex % loveInLanguages.length];
    languageIndex++;
    floatingWord.replaceChildren();
    const phrase = document.createElement('span');
    phrase.className = 'phrase-text';
    phrase.textContent = item[0];
    phrase.dir = 'auto';
    const language = document.createElement('small');
    language.className = 'language-label';
    language.textContent = item[1];
    floatingWord.append(phrase, language);
    eyebrow.textContent = 'sevgi dunyo tillarida';
  };
  showNext();
  languageTimer = setInterval(showNext, 2200);
}

function stopLanguageCycle() {
  if (languageTimer) clearInterval(languageTimer);
  languageTimer = null;
}

revealLove.addEventListener('click', () => {
  stopLanguageCycle();
  floatingWord.replaceChildren();
  const finalPhrase = document.createElement('span');
  finalPhrase.className = 'phrase-text';
  finalPhrase.textContent = 'Sizni yaxshi ko‘raman, oyijon';
  const finalLanguage = document.createElement('small');
  finalLanguage.className = 'language-label';
  finalLanguage.textContent = 'O‘zbekcha';
  floatingWord.append(finalPhrase, finalLanguage);
  eyebrow.textContent = 'faqat sen uchun';
  finalMessage.textContent = 'Sizni juda yaxshi ko‘raman, oyijon! ♥';
  finalMessage.classList.add('visible');
  revealLove.textContent = 'Mehr bilan yaratilgan ✨';
});

function createParticles() {
  const field = document.getElementById('particles');
  if (field.childElementCount) return;
  for (let i = 0; i < 42; i++) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${35 + Math.random() * 65}%`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    particle.style.animationDuration = `${4 + Math.random() * 5}s`;
    field.appendChild(particle);
  }
}

function tone(frequency, startAt, duration, volume, type='sine') {
  if (!audioContext || !masterGain) return;
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startAt);
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(volume, startAt + 0.08);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  oscillator.connect(envelope);
  envelope.connect(masterGain);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.03);
}

function playMusicBeat() {
  if (!musicOn || !audioContext) return;
  const now = audioContext.currentTime;
  const melodyNote = melody[noteIndex % melody.length];
  tone(melodyNote, now, 1.15, 0.11, 'sine');
  tone(melodyNote * 2, now, 0.55, 0.018, 'triangle');

  if (noteIndex % 4 === 0) {
    const bassNote = bass[Math.floor(noteIndex / 4) % bass.length];
    tone(bassNote, now, 2.7, 0.055, 'triangle');
    tone(bassNote * 1.5, now, 2.1, 0.018, 'sine');
  }
  noteIndex++;
}

async function startMusic() {
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    await audioContext.resume();
    if (!masterGain) {
      masterGain = audioContext.createGain();
      masterGain.gain.value = 0.32;
      masterGain.connect(audioContext.destination);
    }
    if (musicOn) return;
    musicOn = true;
    soundToggle.innerHTML = '♫ <span>musiqa yoqilgan</span>';
    soundToggle.classList.add('active');
    playMusicBeat();
    musicTimer = setInterval(playMusicBeat, 720);
  } catch (error) {
    soundToggle.innerHTML = '♫ <span>ovoz mavjud emas</span>';
  }
}

function stopMusic() {
  musicOn = false;
  if (musicTimer) clearInterval(musicTimer);
  musicTimer = null;
  soundToggle.innerHTML = '♫ <span>musiqa o‘chiq</span>';
  soundToggle.classList.remove('active');
}

soundToggle.addEventListener('click', async () => {
  if (musicOn) stopMusic();
  else await startMusic();
});

document.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') setStage(currentStage + 1);
  if (event.key === 'ArrowLeft') setStage(currentStage - 1);
});
