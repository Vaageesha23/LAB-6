// script.js
// Experiment 6 — Conditional Greetings with DOM updates, conditions, and animations

// Elements
const form = document.getElementById('greetForm');
const nameInput = document.getElementById('name');
const moodSelect = document.getElementById('moodSelect');
const moodFree = document.getElementById('moodFree');
const result = document.getElementById('result');
const resetBtn = document.getElementById('resetBtn');

// Helper: determine time of day
function getTimeLabel(hour) {
  // hour is 0-23
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
}

// Helper: pick emoji + color for mood
function moodMeta(moodRaw) {
  const m = (moodRaw || '').toLowerCase().trim();
  if (!m) return { emoji: '🙂', color: 'var(--neutral)', label: 'feeling fine' };

  // known moods — map to emoji + background color
  const map = {
    happy:   { emoji: '😄', color: 'var(--happy)', label: 'happy' },
    excited: { emoji: '🤩', color: 'var(--excited)', label: 'excited' },
    tired:   { emoji: '😴', color: 'var(--tired)', label: 'tired' },
    sad:     { emoji: '😔', color: 'var(--sad)', label: 'sad' },
    curious: { emoji: '🧐', color: 'var(--curious)', label: 'curious' },
    neutral: { emoji: '😐', color: 'var(--neutral)', label: 'neutral' }
  };

  // if exact match use it
  if (map[m]) return map[m];

  // some fuzzy matches
  if (m.includes('good') || m.includes('great') || m.includes('glad')) return map['happy'];
  if (m.includes('sleep') || m.includes('tire')) return map['tired'];
  if (m.includes('sad') || m.includes('down')) return map['sad'];
  if (m.includes('excite') || m.includes('yay')) return map['excited'];
  if (m.includes('curio') || m.includes('think')) return map['curious'];

  // default for unknown custom mood
  return { emoji: '✨', color: 'var(--neutral)', label: moodRaw };
}

// Build message text based on name, mood, and time
function buildGreeting(name, mood, timeLabel) {
  const safeName = name ? name.trim() : '';
  const person = safeName ? safeName : 'friend';

  // time phrases
  const timePhrases = {
    morning: 'Good morning',
    afternoon: 'Good afternoon',
    evening: 'Good evening',
    night: 'Good night'
  };
  const timePhrase = timePhrases[timeLabel] || 'Hello';

  // mood variations — simple conditional content
  let moodPhrase;
  const mLower = (mood || '').toLowerCase();
  if (!mLower) {
    moodPhrase = "hope you're doing well today.";
  } else if (mLower.includes('happy') || mLower.includes('great') || mLower.includes('excited')) {
    moodPhrase = "love that energy — have an amazing day!";
  } else if (mLower.includes('tired') || mLower.includes('sleep')) {
    moodPhrase = "take it easy — maybe treat yourself to a short rest.";
  } else if (mLower.includes('sad') || mLower.includes('down')) {
    moodPhrase = "I'm sorry you're feeling down — small steps can help, you matter.";
  } else if (mLower.includes('curio') || mLower.includes('learn') || mLower.includes('think')) {
    moodPhrase = "awesome — curiosity powers creativity. Keep exploring!";
  } else {
    // include the mood word in the sentence for custom moods
    moodPhrase = `feeling ${mood.trim()} — that's noted. Hope your ${timeLabel} gets even better.`;
  }

  return `${timePhrase}, ${person}! — ${moodPhrase}`;
}

// Create the greeting card element and insert into DOM
function showGreetingCard(name, mood) {
  // clear old content
  result.innerHTML = '';

  const now = new Date();
  const timeLabel = getTimeLabel(now.getHours());
  const greetingText = buildGreeting(name, mood, timeLabel);
  const meta = moodMeta(mood);

  // card container
  const card = document.createElement('div');
  card.className = 'greeting-card';
  // mood badge
  const badge = document.createElement('div');
  badge.className = 'mood-badge pulse';
  badge.style.background = meta.color;
  badge.textContent = meta.emoji;
  badge.setAttribute('aria-hidden', 'true');

  // text block
  const text = document.createElement('div');
  text.className = 'greet-text';
  const h2 = document.createElement('h2');
  h2.textContent = greetingText;
  const p = document.createElement('p');
  p.className = 'small-label';
  p.textContent = `Time: ${timeLabel.charAt(0).toUpperCase() + timeLabel.slice(1)} • Mood: ${meta.label}`;

  text.appendChild(h2);
  text.appendChild(p);

  card.appendChild(badge);
  card.appendChild(text);

  // insert into DOM
  result.appendChild(card);

  // small accessibility: focus the card so screen readers notice change
  card.setAttribute('tabindex', '-1');
  card.focus({ preventScroll: true });

  // Trigger animation after insertion
  // Add class .show on next frame so CSS transition runs
  requestAnimationFrame(() => {
    card.classList.add('show');
  });
}

// Event handlers
form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const name = nameInput.value;
  // choose typed mood first if present else select
  const mood = moodFree.value.trim() !== '' ? moodFree.value : moodSelect.value;
  showGreetingCard(name, mood);
});

resetBtn.addEventListener('click', () => {
  form.reset();
  // restore placeholder
  result.innerHTML = `<div class="placeholder"><p>Waiting for your name and mood…</p></div>`;
});
