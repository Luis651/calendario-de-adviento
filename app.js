// ==========================================================================
// app.js - Lógica Principal del Álbum de Adviento Navideño
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  // --- ESTADO DE LA APLICACIÓN ---
  const STORAGE_KEY_PROGRESS = 'adviento_completed_days_v1';
  const STORAGE_KEY_DEV = 'adviento_dev_mode_v1';
  const STORAGE_KEY_COUPONS = 'adviento_claimed_coupons_v1';

  let completedDays = JSON.parse(localStorage.getItem(STORAGE_KEY_PROGRESS) || '[]');
  let claimedCoupons = JSON.parse(localStorage.getItem(STORAGE_KEY_COUPONS) || '[]');
  let devSettings = JSON.parse(localStorage.getItem(STORAGE_KEY_DEV) || '{"unlockAll": false, "simulatedDay": null}');

  let activeDayData = null;
  let activeAudio = null;
  let isAmbientPlaying = false;

  // Fecha actual o simulada
  function getCurrentAdventDay() {
    if (devSettings.unlockAll) return 24; // Todos desbloqueados
    if (devSettings.simulatedDay) return parseInt(devSettings.simulatedDay, 10);

    const now = new Date();
    const currentMonth = now.getMonth(); // 11 = Diciembre
    const currentDate = now.getDate();

    // Si aún no es diciembre, estamos en modo previo (día 1 desbloqueado para probar, o 0)
    if (currentMonth < CALENDAR_CONFIG.month) {
      return 1; // Permite probar el día 1 antes de diciembre
    } else if (currentMonth > CALENDAR_CONFIG.month) {
      return 24; // Si ya pasó diciembre, todo está accesible
    } else {
      return currentDate; // Día real de diciembre
    }
  }

  // --- ELEMENTOS DEL DOM ---
  const albumCoverSection = document.getElementById('albumCoverSection');
  const albumPagesSection = document.getElementById('albumPagesSection');
  const openAlbumBtn = document.getElementById('openAlbumBtn');
  const backToCoverBtn = document.getElementById('backToCoverBtn');
  const interactiveCover = document.getElementById('interactiveCover');

  const gridPageOne = document.getElementById('gridPageOne');
  const gridPageTwo = document.getElementById('gridPageTwo');
  const pageOne = document.getElementById('pageOne');
  const pageTwo = document.getElementById('pageTwo');
  const prevPageBtn = document.getElementById('prevPageBtn');
  const nextPageBtn = document.getElementById('nextPageBtn');
  const mobilePrevBtn = document.getElementById('mobilePrevBtn');
  const mobileNextBtn = document.getElementById('mobileNextBtn');
  const mobilePageIndicator = document.getElementById('mobilePageIndicator');

  const unlockedCounter = document.getElementById('unlockedCounter');
  const progressBar = document.getElementById('progressBar');

  // Modales
  const gameModal = document.getElementById('gameModal');
  const closeGameBtn = document.getElementById('closeGameBtn');
  const gameContainer = document.getElementById('gameContainer');
  const gameModalTitle = document.getElementById('gameModalTitle');
  const gameModalSubtitle = document.getElementById('gameModalSubtitle');
  const gameDayBadge = document.getElementById('gameDayBadge');
  const skipGameBtn = document.getElementById('skipGameBtn');

  const rewardModal = document.getElementById('rewardModal');
  const closeRewardBtn = document.getElementById('closeRewardBtn');
  const rewardPhotoImg = document.getElementById('rewardPhotoImg');
  const rewardQuote = document.getElementById('rewardQuote');
  const rewardDateStamp = document.getElementById('rewardDateStamp');
  const rewardHeading = document.getElementById('rewardHeading');
  const rewardNote = document.getElementById('rewardNote');
  const rewardLetterBox = document.getElementById('rewardLetterBox');
  const rewardLetterText = document.getElementById('rewardLetterText');
  const rewardAudioPlayer = document.getElementById('rewardAudioPlayer');
  const rewardAudioTitle = document.getElementById('rewardAudioTitle');
  const hiddenAudioEl = document.getElementById('hiddenAudioEl');
  const audioPlayPauseBtn = document.getElementById('audioPlayPauseBtn');
  const audioTimeLabel = document.getElementById('audioTimeLabel');
  const audioProgressFill = document.getElementById('audioProgressFill');
  const audioScrubberTrack = document.getElementById('audioScrubberTrack');
  const rewardVideoBox = document.getElementById('rewardVideoBox');
  const rewardVideoEl = document.getElementById('rewardVideoEl');
  const polaroidVideoEl = document.getElementById('polaroidVideoEl');
  const rewardCouponBox = document.getElementById('rewardCouponBox');
  const couponTitle = document.getElementById('couponTitle');
  const couponDetails = document.getElementById('couponDetails');
  const couponCode = document.getElementById('couponCode');
  const claimCouponBtn = document.getElementById('claimCouponBtn');
  const replayGameBtn = document.getElementById('replayGameBtn');
  const keepBrowsingBtn = document.getElementById('keepBrowsingBtn');

  // Audio ambiental y Modo Creador (oculto con gesto secreto)
  const ambientAudio = document.getElementById('ambientAudio');
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const secretDevTrigger = document.getElementById('secretDevTrigger');
  const devPanel = document.getElementById('devPanel');
  const closeDevPanelBtn = document.getElementById('closeDevPanelBtn');
  const unlockAllCheckbox = document.getElementById('unlockAllCheckbox');
  const simulatedDateInput = document.getElementById('simulatedDateInput');
  const applyDateBtn = document.getElementById('applyDateBtn');
  const restoreRealDateBtn = document.getElementById('restoreRealDateBtn');
  const resetProgressBtn = document.getElementById('resetProgressBtn');

  const toastAlert = document.getElementById('toastAlert');
  const toastTitle = document.getElementById('toastTitle');
  const toastMessage = document.getElementById('toastMessage');

  // Inicializar nombres
  document.getElementById('headerCoupleNames').innerText = CALENDAR_CONFIG.coupleNames;
  document.getElementById('coverCoupleNames').innerText = CALENDAR_CONFIG.coupleNames;

  // --- EFECTO DE NIEVE CÁLIDA (CANVAS) ---
  function initSnow() {
    const canvas = document.getElementById('snowCanvas');
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const flakes = Array.from({ length: 65 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.8 + 0.8,
      density: Math.random() * 1.5,
      speedY: Math.random() * 1.2 + 0.4,
      speedX: (Math.random() - 0.5) * 0.6,
      opacity: Math.random() * 0.6 + 0.3
    }));

    function drawSnow() {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';

      flakes.forEach(f => {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.fill();

        f.y += f.speedY;
        f.x += f.speedX;

        if (f.y > height) {
          f.y = -5;
          f.x = Math.random() * width;
        }
        if (f.x > width) f.x = 0;
        if (f.x < 0) f.x = width;
      });

      requestAnimationFrame(drawSnow);
    }
    drawSnow();
  }
  initSnow();

  // --- EFECTO DE CONFETI CELEBRATORIO ---
  function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = Array.from({ length: 90 }, () => ({
      x: canvas.width / 2,
      y: canvas.height / 2,
      w: Math.random() * 8 + 5,
      h: Math.random() * 12 + 6,
      color: ['#d4af37', '#e63946', '#52b788', '#f4a261', '#ffffff'][Math.floor(Math.random() * 5)],
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.8) * 18,
      gravity: 0.35,
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10
    }));

    let frames = 0;
    function renderConfetti() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();

        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.vRot;
      });

      frames++;
      if (frames < 120) {
        requestAnimationFrame(renderConfetti);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    renderConfetti();
  }

  // --- MÚSICA AMBIENTAL (Por defecto activa, clic para pausar) ---
  ambientAudio.src = CALENDAR_CONFIG.ambientMusicUrl;
  ambientAudio.volume = 0.40;
  let userExplicitlyPaused = false;
  let ambientPausedByMedia = false;

  function startAmbientMusic() {
    if (userExplicitlyPaused || isAmbientPlaying) return;
    ambientAudio.play().then(() => {
      isAmbientPlaying = true;
      musicToggleBtn.classList.add('active');
      musicToggleBtn.title = "Pausar música de fondo";
    }).catch(() => {
      // Si el navegador bloqueó el autoplay sin interacción previa, esperará al primer toque
    });
  }

  function pauseAmbientForMedia() {
    if (isAmbientPlaying) {
      ambientAudio.pause();
      isAmbientPlaying = false;
      ambientPausedByMedia = true;
      musicToggleBtn.classList.remove('active');
    }
  }

  function resumeAmbientAfterMedia() {
    if (ambientPausedByMedia && !userExplicitlyPaused) {
      ambientPausedByMedia = false;
      startAmbientMusic();
    }
  }

  // Pausar música de fondo automáticamente al reproducir un video o audio de recompensa
  [rewardVideoEl, polaroidVideoEl, hiddenAudioEl].forEach(mediaEl => {
    if (!mediaEl) return;
    mediaEl.addEventListener('play', pauseAmbientForMedia);
    mediaEl.addEventListener('ended', resumeAmbientAfterMedia);
  });

  // Intentar reproducir música automáticamente por defecto
  startAmbientMusic();

  // En caso de bloqueo por política de navegador en iOS/Chrome, reproducir en el primer toque
  const triggerAutoMusicOnGesture = () => {
    if (!userExplicitlyPaused && !isAmbientPlaying) {
      startAmbientMusic();
    }
  };
  window.addEventListener('click', triggerAutoMusicOnGesture, { once: true });
  window.addEventListener('touchstart', triggerAutoMusicOnGesture, { once: true });

  musicToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isAmbientPlaying) {
      ambientAudio.pause();
      isAmbientPlaying = false;
      userExplicitlyPaused = true; // El usuario eligió detenerla
      ambientPausedByMedia = false;
      musicToggleBtn.classList.remove('active');
      musicToggleBtn.title = "Reanudar música de fondo";
    } else {
      userExplicitlyPaused = false;
      ambientPausedByMedia = false;
      startAmbientMusic();
    }
  });

  // --- MODO CREADOR / PRUEBAS (Activación secreta: 5 toques rápidos en "Luis & Karla") ---
  let secretTapCount = 0;
  let secretTapTimer = null;

  if (secretDevTrigger) {
    secretDevTrigger.addEventListener('click', () => {
      secretTapCount++;
      clearTimeout(secretTapTimer);

      if (secretTapCount >= 5) {
        secretTapCount = 0;
        devPanel.classList.toggle('hidden');
        if (!devPanel.classList.contains('hidden')) {
          showToast('🛠️ Modo Creador', 'Panel secreto activado.');
        }
      } else {
        secretTapTimer = setTimeout(() => {
          secretTapCount = 0;
        }, 2500);
      }
    });
  }

  closeDevPanelBtn.addEventListener('click', () => {
    devPanel.classList.add('hidden');
  });

  unlockAllCheckbox.checked = devSettings.unlockAll;
  unlockAllCheckbox.addEventListener('change', () => {
    devSettings.unlockAll = unlockAllCheckbox.checked;
    saveDevSettings();
    renderAllEnvelopes();
    showToast('Modo Pruebas', devSettings.unlockAll ? '¡Todos los 24 días desbloqueados!' : 'Restaurada fecha normal.');
  });

  if (devSettings.simulatedDay) {
    simulatedDateInput.value = devSettings.simulatedDay;
  }

  applyDateBtn.addEventListener('click', () => {
    const val = parseInt(simulatedDateInput.value, 10);
    if (val >= 1 && val <= 24) {
      devSettings.simulatedDay = val;
      devSettings.unlockAll = false;
      unlockAllCheckbox.checked = false;
      saveDevSettings();
      renderAllEnvelopes();
      showToast('Fecha Simulada', `Ahora el calendario actúa como si fuera ${val} de diciembre.`);
    }
  });

  if (restoreRealDateBtn) {
    restoreRealDateBtn.addEventListener('click', () => {
      devSettings.unlockAll = false;
      devSettings.simulatedDay = null;
      unlockAllCheckbox.checked = false;
      saveDevSettings();
      renderAllEnvelopes();
      showToast('📅 Fecha Real', 'Calendario sincronizado con la fecha real de hoy.');
    });
  }

  resetProgressBtn.addEventListener('click', () => {
    if (confirm('¿Seguro que deseas reiniciar los recuerdos abiertos? (Se volverán a bloquear)')) {
      completedDays = [];
      claimedCoupons = [];
      localStorage.removeItem(STORAGE_KEY_PROGRESS);
      localStorage.removeItem(STORAGE_KEY_COUPONS);
      localStorage.removeItem('adviento_wheel_results_v1');
      renderAllEnvelopes();
      showToast('Progreso Reiniciado', 'Los días han vuelto a su estado original.');
    }
  });

  function saveDevSettings() {
    localStorage.setItem(STORAGE_KEY_DEV, JSON.stringify(devSettings));
  }

  // --- TOAST NOTIFICATIONS (Anti-Trampa) ---
  let toastTimeout = null;
  function showToast(title, message) {
    clearTimeout(toastTimeout);
    toastTitle.innerText = title;
    toastMessage.innerText = message;
    toastAlert.classList.remove('hidden');

    toastTimeout = setTimeout(() => {
      toastAlert.classList.add('hidden');
    }, 3800);
  }

  // --- NAVEGACIÓN DEL ÁLBUM (Portada <-> Páginas) ---
  openAlbumBtn.addEventListener('click', () => {
    // Animación suave de apertura
    interactiveCover.style.transform = 'rotateY(-140deg)';
    interactiveCover.style.transition = 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    
    // Iniciar música por defecto si no ha sido pausada
    if (!userExplicitlyPaused && !isAmbientPlaying) {
      startAmbientMusic();
    }

    setTimeout(() => {
      albumCoverSection.classList.add('hidden');
      albumPagesSection.classList.remove('hidden');
      renderAllEnvelopes();
    }, 450);
  });

  backToCoverBtn.addEventListener('click', () => {
    albumPagesSection.classList.add('hidden');
    albumCoverSection.classList.remove('hidden');
    interactiveCover.style.transform = 'none';
  });

  // Paginación (Desktop y Móvil)
  let activeMobilePage = 1;
  function updatePageVisibility() {
    if (window.innerWidth <= 900) {
      if (activeMobilePage === 1) {
        pageOne.classList.remove('hidden-mobile');
        pageTwo.classList.add('hidden-mobile');
        mobilePageIndicator.innerText = 'Página 1: Días 1 a 12';
      } else {
        pageOne.classList.add('hidden-mobile');
        pageTwo.classList.remove('hidden-mobile');
        mobilePageIndicator.innerText = 'Página 2: Días 13 a 24';
      }
    } else {
      pageOne.classList.remove('hidden-mobile');
      pageTwo.classList.remove('hidden-mobile');
    }
  }

  prevPageBtn.addEventListener('click', () => {
    pageOne.scrollIntoView({ behavior: 'smooth' });
    prevPageBtn.classList.add('active');
    nextPageBtn.classList.remove('active');
  });

  nextPageBtn.addEventListener('click', () => {
    pageTwo.scrollIntoView({ behavior: 'smooth' });
    nextPageBtn.classList.add('active');
    prevPageBtn.classList.remove('active');
  });

  mobilePrevBtn.addEventListener('click', () => {
    activeMobilePage = 1;
    updatePageVisibility();
  });

  mobileNextBtn.addEventListener('click', () => {
    activeMobilePage = 2;
    updatePageVisibility();
  });

  window.addEventListener('resize', updatePageVisibility);

  // --- RENDERIZADO DE LOS 24 DÍAS (SOBRES FÍSICOS) ---
  function renderAllEnvelopes() {
    gridPageOne.innerHTML = '';
    gridPageTwo.innerHTML = '';

    const currentDay = getCurrentAdventDay();
    let openedCount = 0;

    CALENDAR_CONFIG.days.forEach(dayData => {
      const isOpened = completedDays.includes(dayData.day);
      const isToday = dayData.day === currentDay && !isOpened;
      const isLocked = dayData.day > currentDay && !devSettings.unlockAll;

      if (isOpened) openedCount++;

      const envelopeEl = document.createElement('div');
      envelopeEl.className = 'advent-envelope';
      envelopeEl.dataset.day = dayData.day;

      if (dayData.day === 24) envelopeEl.classList.add('day-24');

      if (isOpened) {
        envelopeEl.classList.add('opened');
      } else if (isToday) {
        envelopeEl.classList.add('today');
      } else if (isLocked) {
        envelopeEl.classList.add('locked');
      }

      // Pestaña triangular del sobre
      const flap = document.createElement('div');
      flap.className = 'envelope-flap';
      envelopeEl.appendChild(flap);

      // Si está disponible hoy, mostrar etiqueta
      if (isToday) {
        const todayBanner = document.createElement('div');
        todayBanner.className = 'today-banner';
        todayBanner.innerText = '✨ ¡Hoy!';
        envelopeEl.appendChild(todayBanner);
      }

      // Si está bloqueado, mostrar candado sutil
      if (isLocked) {
        const lockBadge = document.createElement('span');
        lockBadge.className = 'lock-badge';
        lockBadge.innerText = '🔒';
        envelopeEl.appendChild(lockBadge);
      }

      // Sello de Lacre
      const seal = document.createElement('div');
      seal.className = 'envelope-seal';
      seal.innerText = dayData.day;
      envelopeEl.appendChild(seal);

      // Si ya está abierto, asoma la polaroid
      if (isOpened) {
        const miniPolaroid = document.createElement('div');
        miniPolaroid.className = 'envelope-mini-polaroid';
        const img = document.createElement('img');
        img.src = dayData.reward.photoUrl;
        img.alt = `Recuerdo día ${dayData.day}`;
        miniPolaroid.appendChild(img);
        envelopeEl.appendChild(miniPolaroid);
      }

      // Subtítulo breve
      const tagline = document.createElement('p');
      tagline.className = 'envelope-tagline';
      tagline.innerText = isOpened ? '✨ Descubierto' : (isLocked ? `Día ${dayData.day}` : dayData.subtitle || `Día ${dayData.day}`);
      envelopeEl.appendChild(tagline);

      // Icono del tipo de sorpresa/juego
      const gameIcon = document.createElement('span');
      gameIcon.className = 'mini-game-icon';
      const iconsMap = {
        puzzle: '🧩',
        crossword: '✏️',
        scratch: '🪙',
        memory: '🃏',
        letter: '💌',
        wheel: '🎡',
        wordle: '🔤',
        trivia: '❓',
        record: '🎶',
        video: '🎬'
      };
      gameIcon.innerText = iconsMap[dayData.gameType] || '🎁';
      envelopeEl.appendChild(gameIcon);

      // Evento de clic
      envelopeEl.addEventListener('click', () => {
        handleDayClick(dayData, isLocked, isOpened);
      });

      // Insertar en la página 1 (1..12) o página 2 (13..24)
      if (dayData.day <= 12) {
        gridPageOne.appendChild(envelopeEl);
      } else {
        gridPageTwo.appendChild(envelopeEl);
      }
    });

    // Actualizar contador y barra de progreso
    unlockedCounter.innerText = openedCount;
    const percent = Math.round((openedCount / 24) * 100);
    progressBar.style.width = `${percent}%`;
    updatePageVisibility();
  }

  // --- MANEJO DE CLIC EN UN DÍA ---
  function handleDayClick(dayData, isLocked, isOpened) {
    if (isLocked) {
      // Efecto de vibración física
      const card = document.querySelector(`.advent-envelope[data-day="${dayData.day}"]`);
      if (card) {
        card.classList.remove('shake-animation');
        void card.offsetWidth; // Trigger reflow
        card.classList.add('shake-animation');
      }

      const tenderMessages = [
        `¡Paciencia mi amor! ❄️ Este recuerdo se abrirá el ${dayData.day} de diciembre.`,
        `¡Sin hacer trampa, preciosa/o! 🤫 Lo bueno se hace esperar. Vuelve el día ${dayData.day}.`,
        `¡Aún no es momento! ✨ Este sobre tiene una sorpresa especial para el ${dayData.day}.`
      ];
      const randomMsg = tenderMessages[Math.floor(Math.random() * tenderMessages.length)];
      showToast(`Día ${dayData.day} Bloqueado 🔒`, randomMsg);
      return;
    }

    activeDayData = dayData;

    if (dayData.gameType === 'video') {
      // Día de video directo: marcar como descubierto, celebrar y abrir la polaroid con video
      if (!isOpened) {
        completedDays.push(dayData.day);
        localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(completedDays));
        launchConfetti();
        renderAllEnvelopes();
      }
      openRewardModal(dayData);
    } else if (isOpened) {
      // Ya fue completado antes: abrir directamente la recompensa (o dar opción de rejugar)
      openRewardModal(dayData);
    } else {
      // No ha sido completado: abrir el minijuego
      openGameModal(dayData);
    }
  }

  // --- MODAL DE MINIJUEGO ---
  function openGameModal(dayData) {
    gameDayBadge.innerText = `Día ${dayData.day} de Adviento`;
    gameModalTitle.innerText = dayData.title;
    gameModalSubtitle.innerText = dayData.subtitle || 'Supera este reto para abrir tu sorpresa multimedia';

    // Iniciar motor de juegos
    GamesEngine.initGame(dayData, gameContainer, () => {
      onGameSuccess(dayData);
    });

    gameModal.classList.remove('hidden');
  }

  closeGameBtn.addEventListener('click', () => {
    gameModal.classList.add('hidden');
  });

  skipGameBtn.addEventListener('click', () => {
    if (activeDayData) {
      onGameSuccess(activeDayData);
    }
  });

  // --- COMPLETAR JUEGO CON ÉXITO ---
  function onGameSuccess(dayData) {
    // Guardar progreso si no estaba guardado
    if (!completedDays.includes(dayData.day)) {
      completedDays.push(dayData.day);
      localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(completedDays));
    }

    // Cerrar juego y lanzar confeti
    gameModal.classList.add('hidden');
    launchConfetti();
    renderAllEnvelopes();

    // Abrir modal de recompensa
    setTimeout(() => {
      openRewardModal(dayData);
    }, 400);
  }

  // --- MODAL DE RECOMPENSA (MULTIMEDIA) ---
  function openRewardModal(dayData) {
    const r = dayData.reward;
    const isDirectVideo = dayData.gameType === 'video' && r.videoUrl;

    // Mostrar video directamente dentro del marco Polaroid si es día de video directo
    if (isDirectVideo) {
      rewardPhotoImg.classList.add('hidden');
      polaroidVideoEl.classList.remove('hidden');
      polaroidVideoEl.src = r.videoUrl;
      polaroidVideoEl.load();
      replayGameBtn.classList.add('hidden');
    } else {
      polaroidVideoEl.pause();
      polaroidVideoEl.removeAttribute('src');
      polaroidVideoEl.classList.add('hidden');
      rewardPhotoImg.classList.remove('hidden');
      rewardPhotoImg.src = r.photoUrl || 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800';
      replayGameBtn.classList.remove('hidden');
    }

    // Recuperar el resultado guardado de la ruleta (si aplica)
    let wheelWinner = null;
    if (dayData.gameType === 'wheel') {
      try {
        const wheelResults = JSON.parse(localStorage.getItem('adviento_wheel_results_v1') || '{}');
        wheelWinner = wheelResults[dayData.day] || null;
      } catch (_) {}
    }

    rewardQuote.innerText = `"${r.quote || 'Te amo cada día más.'}"`;
    rewardDateStamp.innerText = `${dayData.day} de Diciembre, 2026`;
    rewardHeading.innerText = isDirectVideo
      ? (r.videoTitle || `🎬 Video del Día ${dayData.day} 🎬`)
      : `✨ Recuerdo del Día ${dayData.day} ✨`;

    if (wheelWinner) {
      rewardNote.innerText = `🎁 Premio ganado en la ruleta: ${wheelWinner}${r.note ? '\n\n' + r.note : ''}`;
    } else if (dayData.gameType === 'scratch' && dayData.gameData?.secretText) {
      rewardNote.innerText = `🎁 Premio descubierto: ${dayData.gameData.secretText}${r.note ? '\n\n' + r.note : ''}`;
    } else {
      rewardNote.innerText = r.note || '';
    }

    // Carta extensa (si existe)
    if (r.letterContent) {
      rewardLetterBox.classList.remove('hidden');
      rewardLetterText.innerText = r.letterContent;
    } else {
      rewardLetterBox.classList.add('hidden');
    }

    // Audio personalizado (si existe)
    if (r.audioUrl) {
      rewardAudioPlayer.classList.remove('hidden');
      rewardAudioTitle.innerText = r.audioTitle || 'Nota de voz especial';
      hiddenAudioEl.src = r.audioUrl;
      hiddenAudioEl.currentTime = 0;
      audioPlayPauseBtn.innerText = '▶';
      audioProgressFill.style.width = '0%';
      audioTimeLabel.innerText = '0:00 / 0:00';
      setupAudioPlayer();
    } else {
      rewardAudioPlayer.classList.add('hidden');
      hiddenAudioEl.pause();
    }

    // Video personalizado secundario (para días que tienen juego + foto + video, ej. Día 16)
    if (r.videoUrl && !isDirectVideo) {
      rewardVideoBox.classList.remove('hidden');
      rewardVideoEl.src = r.videoUrl;
    } else {
      rewardVideoBox.classList.add('hidden');
      rewardVideoEl.pause();
    }

    // Cupón canjeable (si existe)
    if (r.coupon) {
      rewardCouponBox.classList.remove('hidden');
      const finalCouponTitle = wheelWinner ? `Vale por: ${wheelWinner}` : r.coupon.title;
      const finalCouponCode = r.coupon.code || `CUPON-${dayData.day}`;

      couponTitle.innerText = finalCouponTitle;
      couponDetails.innerText = wheelWinner
        ? `🎡 Premio elegido en la ruleta para Rokyy. ¡Se cumple hoy sin excusas!`
        : r.coupon.details;
      couponCode.innerText = finalCouponCode;

      const isClaimed = claimedCoupons.includes(dayData.day);
      if (isClaimed) {
        claimCouponBtn.innerText = '✓ Canjeado • Enviar WhatsApp';
        claimCouponBtn.classList.add('claimed');
      } else {
        claimCouponBtn.innerText = '❤️ Canjear Cupón';
        claimCouponBtn.classList.remove('claimed');
      }

      claimCouponBtn.onclick = () => {
        if (!claimedCoupons.includes(dayData.day)) {
          claimedCoupons.push(dayData.day);
          localStorage.setItem(STORAGE_KEY_COUPONS, JSON.stringify(claimedCoupons));
          claimCouponBtn.innerText = '✓ Canjeado • Enviar WhatsApp';
          claimCouponBtn.classList.add('claimed');
          launchConfetti();
          showToast('¡Cupón Canjeado!', 'Abriendo WhatsApp para avisarle a Rokyy ❤️');
        }

        // Abrir WhatsApp con el mensaje del premio canjeado
        const phone = (CALENDAR_CONFIG.whatsappNumber || '584122285207').replace(/[^\d]/g, '');
        const waMessage = `¡Hola Rokyy! 🎄❤️\n\nAcabo de canjear mi cupón del *Día ${dayData.day}* de nuestro Calendario de Adviento:\n\n🎁 *${finalCouponTitle}*\n🔑 Código: ${finalCouponCode}\n\n¡Ya quiero disfrutarlo contigo! ✨`;
        const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(waMessage)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      };
    } else {
      rewardCouponBox.classList.add('hidden');
    }

    rewardModal.classList.remove('hidden');
  }

  function closeRewardModalAndCleanup() {
    rewardModal.classList.add('hidden');
    hiddenAudioEl.pause();
    rewardVideoEl.pause();
    polaroidVideoEl.pause();
    resumeAmbientAfterMedia();
  }

  closeRewardBtn.addEventListener('click', closeRewardModalAndCleanup);
  keepBrowsingBtn.addEventListener('click', closeRewardModalAndCleanup);

  replayGameBtn.addEventListener('click', () => {
    closeRewardModalAndCleanup();
    if (activeDayData && activeDayData.gameType !== 'video') {
      openGameModal(activeDayData);
    }
  });

  // --- CONFIGURACIÓN DEL REPRODUCTOR DE AUDIO PERSONALIZADO ---
  function setupAudioPlayer() {
    function formatTime(sec) {
      if (isNaN(sec)) return '0:00';
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    hiddenAudioEl.onloadedmetadata = () => {
      audioTimeLabel.innerText = `0:00 / ${formatTime(hiddenAudioEl.duration)}`;
    };

    hiddenAudioEl.ontimeupdate = () => {
      const cur = hiddenAudioEl.currentTime;
      const dur = hiddenAudioEl.duration || 1;
      const pct = (cur / dur) * 100;
      audioProgressFill.style.width = `${pct}%`;
      audioTimeLabel.innerText = `${formatTime(cur)} / ${formatTime(dur)}`;
    };

    hiddenAudioEl.onended = () => {
      audioPlayPauseBtn.innerText = '▶';
    };

    audioPlayPauseBtn.onclick = () => {
      if (hiddenAudioEl.paused) {
        hiddenAudioEl.play();
        audioPlayPauseBtn.innerText = '⏸';
      } else {
        hiddenAudioEl.pause();
        audioPlayPauseBtn.innerText = '▶';
      }
    };

    audioScrubberTrack.onclick = (e) => {
      const rect = audioScrubberTrack.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const pct = clickX / width;
      if (hiddenAudioEl.duration) {
        hiddenAudioEl.currentTime = pct * hiddenAudioEl.duration;
      }
    };
  }

  // --- REGISTRO DEL SERVICE WORKER (PWA OFFLINE) ---
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        console.log('PWA Service Worker registrado con éxito:', reg.scope);
      }).catch((err) => {
        console.warn('Registro de Service Worker falló:', err);
      });
    });
  }

  // --- SOPORTE DE GESTOS TÁCTILES (SWIPE EN IPHONE) ---
  let touchStartX = 0;
  let touchEndX = 0;

  const scrapbookSpread = document.querySelector('.scrapbook-spread');
  if (scrapbookSpread) {
    scrapbookSpread.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    scrapbookSpread.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipeGesture();
    }, { passive: true });
  }

  function handleSwipeGesture() {
    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) {
      // Deslizar izquierda: ir a días 13 a 24
      if (activeMobilePage === 1) {
        activeMobilePage = 2;
        updatePageVisibility();
      }
    } else if (touchEndX > touchStartX + swipeThreshold) {
      // Deslizar derecha: volver a días 1 a 12
      if (activeMobilePage === 2) {
        activeMobilePage = 1;
        updatePageVisibility();
      }
    }
  }

  // --- DETECCIÓN DE IPHONE PARA BANNER DE INSTALACIÓN PWA ---
  const iosInstallBanner = document.getElementById('iosInstallBanner');
  const closeIosBannerBtn = document.getElementById('closeIosBannerBtn');

  function checkIosPwaStatus() {
    const isIos = /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase());
    const isStandalone = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
    const bannerDismissed = sessionStorage.getItem('ios_banner_dismissed');

    if (isIos && !isStandalone && !bannerDismissed && iosInstallBanner) {
      setTimeout(() => {
        iosInstallBanner.classList.remove('hidden');
      }, 2500);
    }
  }

  if (closeIosBannerBtn) {
    closeIosBannerBtn.addEventListener('click', () => {
      iosInstallBanner.classList.add('hidden');
      sessionStorage.setItem('ios_banner_dismissed', 'true');
    });
  }

  checkIosPwaStatus();

  // Render inicial al arrancar
  renderAllEnvelopes();

});
