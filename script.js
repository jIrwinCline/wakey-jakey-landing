/* =========================================================================
   Wakey Jakey — landing behavior (vanilla, no deps)
   Edit CONFIG below daily. No backend required to render; forms degrade
   gracefully and tell you (in console) when an endpoint isn't wired.
   ========================================================================= */

const CONFIG = {
  // ---- the bet (update these every morning) ----
  bet: { day: 1, goal: 1000, subscribers: 0 },

  // ---- founding offer ----
  foundingPrice: 29,

  // ---- endpoints / links (leave '' to run in demo mode) ----
  waitlistEndpoint: '',   // POST {email} here (Formspree, Resend, your API…). '' => demo success state.
  preorderUrl: '',        // Stripe Payment Link / checkout URL. '' => sends to the waitlist instead.
  streamUrl: '',          // your live morning co-work stream
  igUrl: '',              // your IG / clips
  jakeySampleUrl: '',     // assets/jakey-sample.mp3 once the voice exists. '' => "voice in the works"
};

/* ---------- helpers ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = (n, w) => String(n).padStart(w, '0');

/* ---------- fill static config values ---------- */
function hydrate() {
  $('#year').textContent = new Date().getFullYear();

  $$('[data-bet="day"]').forEach(el => el.textContent = CONFIG.bet.day);
  $$('[data-bet="subs"]').forEach(el => el.textContent = CONFIG.bet.subscribers);
  $$('[data-config="foundingPrice"]').forEach(el => el.textContent = CONFIG.foundingPrice);

  // links
  const stream = $('[data-link="stream"]'), ig = $('[data-link="ig"]');
  if (stream) stream.href = CONFIG.streamUrl || '#waitlist';
  if (ig) ig.href = CONFIG.igUrl || '#waitlist';
}

/* ---------- count-up ticker (§7,§8) ---------- */
function countTo(el, target, dur = 900) {
  const w = parseInt(el.dataset.pad || '0', 10);
  const fmt = v => (w ? pad(Math.round(v), w) : Math.round(v));
  if (reduce || dur === 0) { el.textContent = fmt(target); return; }
  const start = performance.now();
  const ease = t => 1 - Math.pow(1 - t, 3);
  (function tick(now) {
    const t = Math.min(1, (now - start) / dur);
    el.textContent = fmt(target * ease(t));
    if (t < 1) requestAnimationFrame(tick);
  })(start);
}

function runScoreboard() {
  $$('[data-count]').forEach(el => {
    const key = el.dataset.count;
    const target = key === 'day' ? CONFIG.bet.day
                 : key === 'subs' ? CONFIG.bet.subscribers
                 : 0;
    countTo(el, target);
  });
  const fill = $('#betFill');
  if (fill) {
    const pct = Math.max(0, Math.min(100, (CONFIG.bet.subscribers / CONFIG.bet.goal) * 100));
    requestAnimationFrame(() => { fill.style.width = pct + '%'; });
  }
}

/* ---------- reveal on scroll ---------- */
function setupReveal() {
  const items = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('in-view'));
    runScoreboard();
    return;
  }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in-view');
      if (e.target.id === 'bet') runScoreboard();
      obs.unobserve(e.target);
    });
  }, { threshold: 0.25, rootMargin: '0px 0px -8% 0px' });
  items.forEach(el => io.observe(el));

  // safety: if the bet section never gets observed (tiny viewports), run after load
  setTimeout(() => { if ($('#betFill') && !$('#betFill').style.width) runScoreboard(); }, 2500);
}

/* ---------- hear Jakey (waveform + optional audio) ---------- */
function setupVoice() {
  const wrap = $('#voice'), btn = $('#hearBtn'), meta = $('#voiceMeta');
  if (!btn) return;
  let audio = null, playing = false;

  btn.addEventListener('click', () => {
    playing = !playing;
    wrap.classList.toggle('playing', playing);
    btn.setAttribute('aria-pressed', String(playing));
    btn.textContent = playing ? '❚❚ Jakey' : '▶ hear Jakey';

    if (!CONFIG.jakeySampleUrl) {
      // honest placeholder — no recorded voice yet
      meta.textContent = playing ? `Day ${CONFIG.bet.day}: his voice is still in the studio` : 'his voice is in the works';
      if (playing) setTimeout(() => {
        if (!playing) return;
        playing = false; wrap.classList.remove('playing');
        btn.setAttribute('aria-pressed', 'false'); btn.textContent = '▶ hear Jakey';
      }, 2600);
      return;
    }
    if (!audio) {
      audio = new Audio(CONFIG.jakeySampleUrl);
      audio.addEventListener('ended', () => {
        playing = false; wrap.classList.remove('playing');
        btn.setAttribute('aria-pressed', 'false'); btn.textContent = '▶ hear Jakey';
      });
    }
    if (playing) { audio.currentTime = 0; audio.play().catch(() => {}); meta.textContent = '“morning. let’s go.”'; }
    else audio.pause();
  });
}

/* ---------- waitlist form ---------- */
function setupWaitlist() {
  const form = $('#waitlistForm'), wrap = $('#waitlist'), input = $('#email');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = input.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      input.focus(); input.style.borderColor = 'var(--coral-deep)';
      return;
    }
    const btn = $('button[type=submit]', form);
    btn.disabled = true; btn.textContent = 'adding…';

    try {
      if (CONFIG.waitlistEndpoint) {
        await fetch(CONFIG.waitlistEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, source: 'wakey-jakey-landing' })
        });
      } else {
        console.warn('[wakey-jakey] No CONFIG.waitlistEndpoint set — running in demo mode, email not stored:', email);
      }
      wrap.classList.add('is-sent');
    } catch (err) {
      console.error('[wakey-jakey] waitlist submit failed:', err);
      btn.disabled = false; btn.textContent = 'try again →';
    }
  });
}

/* ---------- founding preorder ---------- */
function setupPreorder() {
  const btn = $('#preorderBtn');
  if (!btn) return;
  if (CONFIG.preorderUrl) {
    btn.href = CONFIG.preorderUrl;
  } else {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      console.warn('[wakey-jakey] No CONFIG.preorderUrl set — routing to waitlist.');
      $('#waitlist').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      $('#email').focus();
    });
  }
}

/* ---------- init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  hydrate();
  setupReveal();
  setupVoice();
  setupWaitlist();
  setupPreorder();
});
