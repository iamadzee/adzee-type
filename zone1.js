document.addEventListener("DOMContentLoaded", function() {
    let wordIdx = 0;
    let letterIdx = 0;
    let mode = null;
    let audioActive = false;
    const audioButton = document.getElementById("audio-based");
    const textButton = document.getElementById("text-based");

    audioButton.addEventListener("click", function() {
        mode = 'audio-based-div';
        document.getElementById("menu").style.display = "none";
        document.getElementById('audio-based-div').hidden = false;
    });

    textButton.addEventListener("click", function() {
        mode = 'text-based-div';
        document.getElementById('text-based-div').hidden = false;
        document.getElementById("menu").style.display = "none";
    });
    const commonWords = [
  "the", "and", "that", "have", "for", "not", "with", "you", "this", "but",
  "his", "from", "they", "say", "her", "she", "will", "one", "all", "would",
  "there", "their", "what", "out", "about", "who", "get", "which", "when", "make",
  "can", "like", "time", "no", "just", "him", "know", "take", "into", "year",
  "your", "good", "some", "could", "them", "see", "other", "than", "then", "now",
  "look", "only", "come", "its", "over", "think", "also", "back", "after", "use",
  "two", "how", "our", "work", "first", "well", "way", "even", "new", "want",
  "because", "any", "these", "give", "day", "most", "us", "are", "was", "were",
  "been", "has", "had", "did", "said", "each", "tell", "does", "set", "three",
  "air", "play", "small", "end", "put", "home", "read", "hand", "port", "large"
];

const rareWords = [
  "zero", "zone", "zoom", "zest", "zinc", "zeal", "zip", "zap", "zen", "zag",
  "quiz", "quit", "quick", "quiet", "queen", "quest", "quote", "quite", "quill", "squad",
  "box", "fox", "six", "mix", "fix", "tax", "wax", "next", "text", "exit",
  "exam", "extra", "exact", "exist", "relax", "index", "pixel", "toxic", "oxide", "apex",
  "jazz", "fizz", "buzz", "fuzz", "haze", "maze", "gaze", "lazy", "crazy", "dizzy",
  "fuzzy", "cozy", "doze", "froze", "prize", "size", "blaze", "glaze", "graze", "seize",
  "jump", "just", "joke", "join", "joy", "jade", "jail", "jar", "jaw", "jet",
  "judge", "juice", "major", "enjoy", "eject", "inject", "object", "reject", "adjust", "banjo",
  "king", "keep", "kind", "key", "kick", "kite", "knot", "knee", "knife", "knock",
  "wave", "west", "wind", "wing", "wise", "wolf", "wood", "word", "yard", "yawn"
];
const keyHistory = {
  e: [], t: [], a: [], n: [], 
  o: null, i: null, s: null, r: null, h: null, l: null,
  d: null, c: null, u: null, m: null, f: null, p: null,
  g: null, w: null, y: null, b: null, v: null, k: null,
  x: null, j: null, q: null, z: null
};
function renderKeyBar(barId, newlyUnlocked = null) {
    const bar = document.getElementById(barId);
    if (!bar) return;
    bar.innerHTML = "";

    Object.keys(keyHistory).forEach(ch => {
        const badge = document.createElement("span");
        badge.textContent = ch.toUpperCase();
        badge.classList.add("key-badge");

        if (keyHistory[ch] === null) {
            badge.classList.add("locked");
        } else {
            badge.classList.add("unlocked");
            if (ch === newlyUnlocked) {
                badge.classList.add("newly-unlocked");
            }
        }

        bar.appendChild(badge);
    });
}

const starterWords = ["eat", "tea", "ten", "net", "tan", "ant", "ate", "neat"];


function getKeyAverage(ch) {
  const arr = keyHistory[ch];
  if (!arr || arr.length === 0) return 0;
  return arr.reduce((sum, val) => sum + val, 0) / arr.length;
}
const TARGET_KEY_WPM = 35;
const MIN_SAMPLES = 5;

function recordKeySpeed(ch, elapsedMs) {
    if (!keyHistory[ch] || elapsedMs <= 0) return;
    const keyWpm = Math.min(250, 0.2 / (elapsedMs / 60000));
    keyHistory[ch].push(keyWpm);
    if (keyHistory[ch].length > 15) keyHistory[ch].shift();
}

function checkAndUnlockNextKey() {
    const unlockedKeys = Object.keys(keyHistory).filter(k => keyHistory[k] !== null);
    const allReady = unlockedKeys.every(
        k => keyHistory[k].length >= MIN_SAMPLES && getKeyAverage(k) >= TARGET_KEY_WPM
    );

    if (allReady) {
        const nextKey = Object.keys(keyHistory).find(k => keyHistory[k] === null);
        if (nextKey) {
            keyHistory[nextKey] = [];
            return nextKey;
        }
    }
    return null;
}

function generateWordBatch(count = 15) {
    const valid = allWords.filter(word => [...word].every(ch => keyHistory[ch] !== null));
    const batch = [];
    for (let i = 0; i < count; i++) {
        batch.push(valid[Math.floor(Math.random() * valid.length)]);
    }
    return batch;
}

    const allWords = [...new Set([...starterWords, ...commonWords, ...rareWords])];
    const validWords = allWords.filter(word => [...word].every(ch => keyHistory[ch] !== null));

    let chosen = generateWordBatch(15);
const practiceText = chosen.join(' ');



  const testContainer = document.getElementById('zone1-test');
  const accuracyDisplay = document.getElementById('zone1-accuracy');
  const speedDisplay = document.getElementById('zone1-speed');

  let charSpans = [];
  let cursorIndex = 0;
  let startTime = null;
  let lastKeyTime = null;
  let errors = 0;

  function renderTest(text) {
    testContainer.innerHTML = '';
    charSpans = [...text].map((char,idx) => {
      const span = document.createElement('span');
      span.textContent = char;
      if (idx === 0) {
        span.classList.add('current');
      }   
        testContainer.appendChild(span);
        return span;
    });
    cursorIndex = 0;
    startTime = null;
    errors = 0;
  }
  function speakLetter(letter) {
    letter = letter.toUpperCase();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(letter);
    window.speechSynthesis.speak(utterance);
  } 
  renderTest(practiceText);
  renderKeyBar("audio-key-bar");

  document.getElementById('audio-play').addEventListener('click', function()  {
    audioActive = true;
    document.getElementById('audio-play').hidden = true;
    speakLetter(chosen[wordIdx][letterIdx]);
  });

  document.addEventListener('keydown', (e) => {
    if (mode!== 'audio-based-div' || !audioActive || e.key.length!==1) return;
    if (mode !== 'audio-based-div') return;
    if (startTime === null) {
      startTime = performance.now();
      lastKeyTime = startTime;
    }
    if (e.key === chosen[wordIdx][letterIdx] ) {
      const now = performance.now();
      recordKeySpeed(e.key, now - lastKeyTime);
      lastKeyTime = now;
      const newlyUnlocked = checkAndUnlockNextKey();
      if (newlyUnlocked) {
        renderKeyBar("audio-key-bar", newlyUnlocked);
      }

      letterIdx++;
      if (letterIdx >= chosen[wordIdx].length) {
        letterIdx = 0;
        wordIdx++;
      }   
      if (wordIdx >= chosen.length) {
        audioActive= false;
        const minutes = (performance.now() - startTime) / 60000;
        const totalChars = chosen.join('').length;
        const wpm = Math.round((totalChars/5) /minutes);
        const accuracy = Math.round((totalChars / (totalChars+ errors))*100 )
      }
      else {
        speakLetter(chosen[wordIdx][letterIdx]);
      }
    }
  });
});
