(function () {
  'use strict';

  const SAMPLE_NAMES = ['@sofia', '@mateo', '@valentina', '@lucas'];
  const SWATCH_COLORS = ['#FF5252', '#FFD740', '#5CC8D6', '#B39DDB', '#FF8A65'];
  const DICT = window.I18N_DICT || {};

  const canvas = document.getElementById('story-canvas');
  const engine = new window.AsciiTreeEngine(canvas);

  // Elements
  const langSelect = document.getElementById('lang-select');
  const statusPill = document.getElementById('engine-status');
  const statusText = document.getElementById('engine-status-text');
  const hudNamesCount = document.getElementById('hud-names-count');
  const hudFps = document.getElementById('hud-fps');

  const btnPause = document.getElementById('btn-pause');
  const btnPauseLabel = document.getElementById('btn-pause-label');
  const btnReplay = document.getElementById('btn-replay');
  const btnSafeGuides = document.getElementById('btn-safe-guides');
  const safeGuides = document.getElementById('safe-guides');

  const btnRecord = document.getElementById('btn-record-video');
  const btnRecordLabel = document.getElementById('btn-record-label');
  const btnExportPng = document.getElementById('btn-export-png');
  const recordDurationSelect = document.getElementById('record-duration');
  const recordingBadge = document.getElementById('recording-badge');
  const recTimer = document.getElementById('rec-timer');
  const exportFeedback = document.getElementById('export-feedback');

  const nameForm = document.getElementById('name-form');
  const nameInput = document.getElementById('name-input');
  const nameError = document.getElementById('name-error');
  const namesList = document.getElementById('names-list');
  const namesEmpty = document.getElementById('names-empty');
  const btnClearNames = document.getElementById('btn-clear-names');
  const btnRestoreSample = document.getElementById('btn-restore-sample');

  const themeSelect = document.getElementById('theme-select');
  const customColorsRow = document.getElementById('custom-colors-row');
  const colorOrn1 = document.getElementById('color-orn-1');
  const colorOrn2 = document.getElementById('color-orn-2');
  const colorOrn3 = document.getElementById('color-orn-3');
  const storyTitleInput = document.getElementById('story-title-input');
  const storySubtitleInput = document.getElementById('story-subtitle-input');
  const ornamentsRange = document.getElementById('ornaments-range');
  const ornamentsVal = document.getElementById('ornaments-val');
  const giftsRange = document.getElementById('gifts-range');
  const giftsVal = document.getElementById('gifts-val');
  const snowRange = document.getElementById('snow-range');
  const snowVal = document.getElementById('snow-val');
  const speedRange = document.getElementById('speed-range');
  const speedVal = document.getElementById('speed-val');

  let currentLang = 'es';
  let names = [...SAMPLE_NAMES];
  let paused = false;
  let isRecording = false;
  let recorder = null;
  let activeStream = null;
  let recordTimerId = null;

  function t(key, vars) {
    const table = DICT[currentLang] || DICT.es || {};
    let str = table[key] || (DICT.es && DICT.es[key]) || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        str = str.replace(`{${k}}`, String(vars[k]));
      });
    }
    return str;
  }

  function applyLanguage(lang, updateDefaultTitle) {
    const prevDefault = t('defaultStoryTitle');
    currentLang = DICT[lang] ? lang : 'es';
    document.documentElement.lang = currentLang;
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key));
    });

    if (updateDefaultTitle && storyTitleInput.value.trim() === prevDefault) {
      const nextTitle = t('defaultStoryTitle');
      storyTitleInput.value = nextTitle;
      engine.updateConfig({ title: nextTitle });
    }

    syncReducedMotion();
    btnPauseLabel.textContent = paused ? t('btnResume') : t('btnPause');
    statusText.textContent = isRecording ? t('statusRecording') : t('statusReady');
    if (!isRecording) {
      btnRecordLabel.textContent = t('btnRecordLabel', { sec: recordDurationSelect.value });
    } else {
      btnRecordLabel.textContent = t('btnStopRecord');
    }
    renderNamesList();
  }

  langSelect.addEventListener('change', () => {
    applyLanguage(langSelect.value, true);
  });

  // Respect prefers-reduced-motion
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  function syncReducedMotion() {
    engine.updateConfig({ reducedMotion: motionQuery.matches });
    hudFps.textContent = motionQuery.matches ? t('fpsStatic') : t('fpsLive');
  }
  syncReducedMotion();
  motionQuery.addEventListener('change', syncReducedMotion);

  function showFeedback(message, isError) {
    exportFeedback.textContent = message;
    exportFeedback.classList.toggle('is-error', Boolean(isError));
    exportFeedback.hidden = false;
  }

  function renderNamesList() {
    namesList.innerHTML = '';
    const count = names.length;
    hudNamesCount.textContent = count === 1 ? t('countOne') : t('countMany', { n: count });
    namesEmpty.hidden = count > 0;
    namesList.hidden = count === 0;
    btnClearNames.hidden = count === 0;

    const activeSwatches = engine.getActivePalette().ornaments || SWATCH_COLORS;

    names.forEach((name, idx) => {
      const li = document.createElement('li');
      li.className = 'name-item';

      const badge = document.createElement('div');
      badge.className = 'name-badge';

      const swatch = document.createElement('span');
      swatch.className = 'name-swatch';
      swatch.style.backgroundColor = activeSwatches[idx % activeSwatches.length];
      swatch.setAttribute('aria-hidden', 'true');

      const span = document.createElement('span');
      span.className = 'name-text';
      span.textContent = name;

      badge.append(swatch, span);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'btn-remove';
      removeBtn.setAttribute('aria-label', t('removeAria', { name }));

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'icon');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.75');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      const l1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l1.setAttribute('x1', '18');
      l1.setAttribute('y1', '6');
      l1.setAttribute('x2', '6');
      l1.setAttribute('y2', '18');
      const l2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l2.setAttribute('x1', '6');
      l2.setAttribute('y1', '6');
      l2.setAttribute('x2', '18');
      l2.setAttribute('y2', '18');
      svg.append(l1, l2);
      removeBtn.appendChild(svg);

      removeBtn.addEventListener('click', () => {
        names.splice(idx, 1);
        engine.updateConfig({ names: [...names] });
        renderNamesList();
      });

      li.append(badge, removeBtn);
      namesList.appendChild(li);
    });

    engine.updateConfig({ names: [...names] });
  }

  nameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const rawInput = nameInput.value.trim();
    if (!rawInput) {
      nameError.textContent = t('errEmptyName');
      nameError.hidden = false;
      nameInput.focus();
      return;
    }

    const entries = rawInput.split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean);
    let added = 0;
    let hadDuplicate = false;

    for (const raw of entries) {
      const clipped = raw.slice(0, 40);
      if (names.some((n) => n.toLowerCase() === clipped.toLowerCase())) {
        hadDuplicate = true;
        continue;
      }
      names.push(clipped);
      added += 1;
    }

    if (added === 0 && hadDuplicate) {
      nameError.textContent = t('errDuplicateName');
      nameError.hidden = false;
      nameInput.focus();
      return;
    }

    nameError.hidden = true;
    nameInput.value = '';
    renderNamesList();
    nameInput.focus();
  });

  nameInput.addEventListener('input', () => {
    if (!nameError.hidden) nameError.hidden = true;
  });

  btnClearNames.addEventListener('click', () => {
    names = [];
    renderNamesList();
  });

  btnRestoreSample.addEventListener('click', () => {
    names = [...SAMPLE_NAMES];
    renderNamesList();
  });

  // Composition & theme controls
  function syncCustomColors() {
    const colors = [colorOrn1.value, colorOrn2.value, colorOrn3.value];
    engine.updateConfig({ customColors: colors });
    renderNamesList();
  }

  themeSelect.addEventListener('change', () => {
    const theme = themeSelect.value;
    customColorsRow.hidden = theme !== 'custom';
    engine.updateConfig({ theme });
    renderNamesList();
  });

  [colorOrn1, colorOrn2, colorOrn3].forEach((picker) => {
    picker.addEventListener('input', syncCustomColors);
  });

  storyTitleInput.addEventListener('input', () => {
    engine.updateConfig({ title: storyTitleInput.value });
  });

  storySubtitleInput.addEventListener('input', () => {
    engine.updateConfig({ subtitle: storySubtitleInput.value });
  });

  ornamentsRange.addEventListener('input', () => {
    const val = Number(ornamentsRange.value);
    ornamentsVal.textContent = String(val);
    engine.updateConfig({ ornamentCount: val });
  });

  giftsRange.addEventListener('input', () => {
    const val = Number(giftsRange.value);
    giftsVal.textContent = String(val);
    engine.updateConfig({ giftCount: val });
  });

  snowRange.addEventListener('input', () => {
    const val = Number(snowRange.value);
    snowVal.textContent = String(val);
    engine.updateConfig({ snowCount: val });
  });

  speedRange.addEventListener('input', () => {
    const val = Number(speedRange.value);
    speedVal.textContent = `${val.toFixed(1)}x`;
    engine.updateConfig({ rotationSpeed: val });
  });

  btnPause.addEventListener('click', () => {
    paused = !paused;
    engine.setPaused(paused);
    btnPause.setAttribute('aria-pressed', String(paused));
    btnPauseLabel.textContent = paused ? t('btnResume') : t('btnPause');
  });

  btnReplay.addEventListener('click', () => {
    if (paused) {
      paused = false;
      engine.setPaused(false);
      btnPause.setAttribute('aria-pressed', 'false');
      btnPauseLabel.textContent = t('btnPause');
    }
    engine.replay();
  });

  btnSafeGuides.addEventListener('click', () => {
    const active = btnSafeGuides.getAttribute('aria-pressed') === 'true';
    const next = !active;
    btnSafeGuides.setAttribute('aria-pressed', String(next));
    safeGuides.hidden = !next;
  });

  recordDurationSelect.addEventListener('change', () => {
    if (!isRecording) {
      btnRecordLabel.textContent = t('btnRecordLabel', { sec: recordDurationSelect.value });
    }
  });

  // PNG Export (1080x1920)
  btnExportPng.addEventListener('click', () => {
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'historia-navidad-1080x1920.png';
      link.href = dataUrl;
      link.click();
      showFeedback(t('msgPngOk'), false);
    } catch (err) {
      showFeedback(t('msgPngErr'), true);
    }
  });

  // Video Export (1080x1920 via MediaRecorder)
  function pickSupportedMimeType() {
    const candidates = [
      'video/mp4;codecs=avc1',
      'video/mp4',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm'
    ];
    if (typeof MediaRecorder === 'undefined') return null;
    for (const mime of candidates) {
      if (MediaRecorder.isTypeSupported(mime)) return mime;
    }
    return '';
  }

  function stopStreamTracks() {
    if (activeStream) {
      activeStream.getTracks().forEach((track) => track.stop());
      activeStream = null;
    }
  }

  function setRecordingState(active) {
    isRecording = active;
    btnExportPng.disabled = active;
    recordDurationSelect.disabled = active;
    recordingBadge.hidden = !active;
    statusPill.classList.toggle('is-recording', active);
    statusText.textContent = active ? t('statusRecording') : t('statusReady');
    btnRecordLabel.textContent = active
      ? t('btnStopRecord')
      : t('btnRecordLabel', { sec: recordDurationSelect.value });
  }

  btnRecord.addEventListener('click', () => {
    if (isRecording && recorder) {
      recorder.stop();
      return;
    }

    if (typeof canvas.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
      showFeedback(t('msgNoMediaRec'), true);
      return;
    }

    const mimeType = pickSupportedMimeType();
    if (mimeType === null) {
      showFeedback(t('msgNoMediaRec'), true);
      return;
    }

    const durationSec = Number(recordDurationSelect.value) || 12;
    activeStream = canvas.captureStream(60);
    const chunks = [];

    try {
      const options = mimeType
        ? { mimeType, videoBitsPerSecond: 10000000 }
        : { videoBitsPerSecond: 10000000 };
      recorder = new MediaRecorder(activeStream, options);
    } catch (err) {
      stopStreamTracks();
      showFeedback(t('msgRecStartErr'), true);
      return;
    }

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    recorder.onstop = () => {
      clearInterval(recordTimerId);
      stopStreamTracks();
      setRecordingState(false);

      const usedMime = (recorder && recorder.mimeType) || mimeType || 'video/webm';
      const ext = usedMime.includes('mp4') ? 'mp4' : 'webm';
      const blob = new Blob(chunks, { type: usedMime });
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `historia-navidad-1080x1920.${ext}`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);

      showFeedback(t('msgRecOk', { ext: ext.toUpperCase() }), false);
    };

    if (paused) {
      paused = false;
      engine.setPaused(false);
      btnPause.setAttribute('aria-pressed', 'false');
      btnPauseLabel.textContent = t('btnPause');
    }

    engine.replay();
    setRecordingState(true);
    exportFeedback.hidden = true;

    let elapsedSec = 0;
    recTimer.textContent = '00:00';
    recordTimerId = setInterval(() => {
      elapsedSec += 1;
      const ss = String(elapsedSec).padStart(2, '0');
      recTimer.textContent = `00:${ss}`;
      if (elapsedSec >= durationSec && recorder && recorder.state === 'recording') {
        recorder.stop();
      }
    }, 1000);

    recorder.start(250);
  });

  // Init
  applyLanguage('es', false);
  engine.start();
})();
