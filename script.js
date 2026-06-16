// ==========================================================================
// Epistola - Dynamic Interactions & Academic Portal Controller
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initAudioPlayer();
  initAnnotations();
  initReplyComposer();
});

// ==========================================================================
// 1. Theme Controller (Academic Light vs. Observatory Dark)
// ==========================================================================
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  // Retrieve theme preference
  const savedTheme = localStorage.getItem('uoa-portal-theme') || 'light';
  htmlElement.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('uoa-portal-theme', newTheme);
    
    // Play creative sound note for theme toggle
    if (newTheme === 'dark') {
      playSynthesisSound(220, 'triangle', 0.4); // Deep night tone
    } else {
      playSynthesisSound(440, 'sine', 0.4); // Bright daylight tone
    }

    showToast(`Theme switched to ${newTheme === 'light' ? 'Academic Ivory' : 'Observatory Dark'}`);
  });
}

// ==========================================================================
// 2. Synthesized Interaction Sound Effects (Web Audio API)
// ==========================================================================
function playSynthesisSound(freq, type = 'sine', duration = 0.3) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = type;
    osc.frequency.value = freq;
    
    gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
    // Smooth release curve
    gainNode.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + duration);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    // Fail silently if browser blocks autoplay audio context
    console.debug('Audio playback delayed until user interaction.');
  }
}

// ==========================================================================
// 3. Audio Readout Simulated Widget
// ==========================================================================
function initAudioPlayer() {
  const audioWidget = document.querySelector('.audio-widget');
  const playBtn = document.getElementById('audio-play-btn');
  const playIcon = document.getElementById('play-icon');
  const pauseIcon = document.getElementById('pause-icon');
  const timeDisplay = document.getElementById('audio-time');
  
  let isPlaying = false;
  let playSeconds = 0;
  const maxDuration = 42; // Simulated total length
  let timerInterval = null;

  function updateTimerText() {
    const currentMin = Math.floor(playSeconds / 60);
    const currentSec = playSeconds % 60;
    const formattedSec = currentSec < 10 ? '0' + currentSec : currentSec;
    timeDisplay.textContent = `${currentMin}:${formattedSec} / 0:42`;
  }

  function tick() {
    playSeconds++;
    if (playSeconds > maxDuration) {
      stopPlayback();
    } else {
      updateTimerText();
      // Generate synthetic academic audio ticking hums (for creative flavor)
      if (playSeconds % 5 === 0) {
        playSynthesisSound(293.66, 'sine', 0.15); // D4 note
      }
    }
  }

  function stopPlayback() {
    isPlaying = false;
    audioWidget.classList.remove('playing');
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
    clearInterval(timerInterval);
    playSeconds = 0;
    updateTimerText();
  }

  playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    if (isPlaying) {
      audioWidget.classList.add('playing');
      playIcon.style.display = 'none';
      pauseIcon.style.display = 'block';
      playSynthesisSound(329.63, 'sine', 0.3); // E4 starting note
      timerInterval = setInterval(tick, 1000);
    } else {
      audioWidget.classList.remove('playing');
      playIcon.style.display = 'block';
      pauseIcon.style.display = 'none';
      playSynthesisSound(220, 'sine', 0.25); // Lower stop note
      clearInterval(timerInterval);
    }
  });
}

// ==========================================================================
// 4. Interactive Document Annotations & Tooltips
// ==========================================================================
function initAnnotations() {
  const annotationBox = document.getElementById('annotation-box');
  const formulas = document.querySelectorAll('.formula');
  const abbreviations = document.querySelectorAll('abbr');

  const dict = {
    'abbr-phd': {
      title: 'PhD (Doctor of Philosophy)',
      def: 'The highest academic degree awarded by universities, representing mastery of a specific subject area and a significant original research contribution.'
    },
    'abbr-html': {
      title: 'HTML (Hypertext Markup Language)',
      def: 'The standard markup language used to create structure and define elements on web pages.'
    },
    'abbr-css': {
      title: 'CSS (Cascading Style Sheets)',
      def: 'A stylesheet language used for describing the presentation, layout, and visual formatting of a document written in HTML.'
    },
    'abbr-bce': {
      title: 'BCE (Before Common Era)',
      def: 'An alternative secular term for BC (Before Christ), standard in modern scientific, historical, and archaeological texts.'
    },
    'abbr-esq': {
      title: 'Esq. (Esquire)',
      def: 'A title of respect, historically indicating a member of the English gentry, in modern times used primarily by lawyers.'
    }
  };

  function updateAnnotationCard(title, definition) {
    annotationBox.innerHTML = `
      <div class="annotation-content">
        <div class="annotation-title">${title}</div>
        <div class="annotation-body">${definition}</div>
      </div>
    `;
    // Add glowing border effect
    annotationBox.style.borderColor = 'var(--accent)';
    playSynthesisSound(587.33, 'triangle', 0.08); // Short high tick
  }

  function resetAnnotationCard() {
    annotationBox.innerHTML = `
      <div class="annotation-placeholder">Select an annotated term in the letter text...</div>
    `;
    annotationBox.style.borderColor = 'var(--border-color)';
  }

  // Bind Formulas
  formulas.forEach(f => {
    f.addEventListener('mouseenter', () => {
      const formula = f.getAttribute('data-formula');
      const def = f.getAttribute('data-def');
      updateAnnotationCard(`Chemical Formula: ${formula}`, def);
    });

    f.addEventListener('mouseleave', resetAnnotationCard);

    // Mobile tap support
    f.addEventListener('click', (e) => {
      e.preventDefault();
      const formula = f.getAttribute('data-formula');
      const def = f.getAttribute('data-def');
      updateAnnotationCard(`Chemical Formula: ${formula}`, def);
    });
  });

  // Bind Abbreviations
  abbreviations.forEach(abbr => {
    const id = abbr.getAttribute('id');
    const titleText = abbr.getAttribute('title');

    abbr.addEventListener('mouseenter', () => {
      if (dict[id]) {
        updateAnnotationCard(dict[id].title, dict[id].def);
      } else {
        updateAnnotationCard(abbr.textContent, titleText || 'Abbreviation code');
      }
    });

    abbr.addEventListener('mouseleave', resetAnnotationCard);

    // Mobile tap support
    abbr.addEventListener('click', (e) => {
      e.preventDefault();
      if (dict[id]) {
        updateAnnotationCard(dict[id].title, dict[id].def);
      } else {
        updateAnnotationCard(abbr.textContent, titleText || 'Abbreviation code');
      }
    });
  });
}

// ==========================================================================
// 5. Interactive Reply Composer Form
// ==========================================================================
function initReplyComposer() {
  const replyForm = document.getElementById('reply-form');
  const replyBody = document.getElementById('reply-body');
  const charCounter = document.getElementById('char-counter');
  const maxChars = 1000;

  // Character Counter update
  replyBody.addEventListener('input', () => {
    const count = replyBody.value.length;
    charCounter.textContent = `${count} / ${maxChars} characters`;

    if (count > maxChars) {
      charCounter.style.color = 'var(--accent)';
      replyBody.value = replyBody.value.substring(0, maxChars);
    } else {
      charCounter.style.color = 'var(--text-secondary)';
    }
  });

  // Handle Form Submit
  replyForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = replyForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Trigger submission animations
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
    submitBtn.innerHTML = `
      <span>Encoding response...</span>
      <div class="pulse-dot" style="margin-left: 8px;"></div>
    `;

    playSynthesisSound(523.25, 'sine', 0.55); // Loading tone sequence C5

    setTimeout(() => {
      playSynthesisSound(659.25, 'sine', 0.2); // Success tone sequence E5
      setTimeout(() => {
        playSynthesisSound(783.99, 'sine', 0.35); // G5 (forming a nice major chord!)
      }, 100);

      // Create detailed toast notification
      showToast('Response secure channel established. Draft submitted to UoA science faculty!', 'success');

      // Reset
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
      submitBtn.innerHTML = originalText;
      replyForm.reset();
      charCounter.textContent = `0 / ${maxChars} characters`;
    }, 1800);
  });
}

// ==========================================================================
// 6. Toast Alerts Utility
// ==========================================================================
function showToast(message, type = 'normal') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  
  toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
  
  // Custom icons based on toast type
  let icon = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="16" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>
  `;

  if (type === 'success') {
    icon = `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
    `;
  }

  toast.innerHTML = `
    ${icon}
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Automatic fadeout after 4 seconds
  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 4000);
}
