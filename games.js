// ==========================================================================
// games.js - Motor de Minijuegos Interactivos para el Calendario de Adviento
// ==========================================================================

const GamesEngine = {

  /**
   * Renderiza el juego correspondiente al día seleccionado
   */
  initGame: function(dayData, containerEl, onComplete) {
    containerEl.innerHTML = '';
    const type = dayData.gameType || 'scratch';

    switch (type) {
      case 'puzzle':
        this.renderPuzzle(dayData, containerEl, onComplete);
        break;
      case 'crossword':
        this.renderCrossword(dayData, containerEl, onComplete);
        break;
      case 'scratch':
        this.renderScratch(dayData, containerEl, onComplete);
        break;
      case 'memory':
        this.renderMemory(dayData, containerEl, onComplete);
        break;
      case 'letter':
        this.renderWaxLetter(dayData, containerEl, onComplete);
        break;
      case 'wheel':
        this.renderWheel(dayData, containerEl, onComplete);
        break;
      case 'wordle':
        this.renderWordle(dayData, containerEl, onComplete);
        break;
      case 'trivia':
        this.renderTrivia(dayData, containerEl, onComplete);
        break;
      case 'record':
        this.renderRecord(dayData, containerEl, onComplete);
        break;
      default:
        this.renderScratch(dayData, containerEl, onComplete);
    }
  },

  // --------------------------------------------------------------------------
  // 1. ROMPECABEZAS DE FOTO (Puzzle con intercambio de piezas táctil)
  // --------------------------------------------------------------------------
  renderPuzzle: function(dayData, container, onComplete) {
    const photoUrl = dayData.gameData.photoUrl || dayData.reward.photoUrl;
    const size = 3; // Cuadrícula 3x3 (9 piezas)
    const totalTiles = size * size;

    const wrapper = document.createElement('div');
    wrapper.style.display = 'flex';
    wrapper.style.flexDirection = 'column';
    wrapper.style.alignItems = 'center';
    wrapper.style.gap = '12px';

    const hintText = document.createElement('p');
    hintText.style.fontSize = '0.85rem';
    hintText.style.color = '#5a4632';
    hintText.innerText = '💡 Toca una pieza y luego otra para intercambiarlas de lugar hasta armar la foto.';
    wrapper.appendChild(hintText);

    const board = document.createElement('div');
    board.className = 'puzzle-board';

    // Generar piezas mezcladas (asegurando que no empiece ya resuelto)
    let tiles = Array.from({ length: totalTiles }, (_, i) => i);
    // Barajado
    do {
      tiles = tiles.sort(() => Math.random() - 0.5);
    } while (tiles.every((val, idx) => val === idx));

    let selectedTileIndex = null;

    function checkWin() {
      const isWon = tiles.every((val, idx) => val === idx);
      if (isWon) {
        board.style.pointerEvents = 'none';
        board.style.boxShadow = '0 0 20px #28a745';
        setTimeout(() => {
          onComplete();
        }, 600);
      }
    }

    function renderBoard() {
      board.innerHTML = '';
      tiles.forEach((correctPos, currentPos) => {
        const tile = document.createElement('div');
        tile.className = 'puzzle-tile';
        tile.style.backgroundImage = `url('${photoUrl}')`;
        
        // Coordenadas fluidas y responsivas para cualquier pantalla
        const row = Math.floor(correctPos / size);
        const col = correctPos % size;
        tile.style.backgroundSize = '300% 300%';
        tile.style.backgroundPosition = `${col * 50}% ${row * 50}%`;

        if (selectedTileIndex === currentPos) {
          tile.style.outline = '3px solid #d4af37';
          tile.style.transform = 'scale(0.94)';
        }

        tile.addEventListener('click', () => {
          if (selectedTileIndex === null) {
            selectedTileIndex = currentPos;
            renderBoard();
          } else {
            // Intercambiar piezas
            const temp = tiles[selectedTileIndex];
            tiles[selectedTileIndex] = tiles[currentPos];
            tiles[currentPos] = temp;
            selectedTileIndex = null;
            renderBoard();
            checkWin();
          }
        });

        board.appendChild(tile);
      });
    }

    renderBoard();
    wrapper.appendChild(board);

    // Botón de ayuda para resolver automáticamente si se le complica
    const solveHelpBtn = document.createElement('button');
    solveHelpBtn.className = 'mini-btn';
    solveHelpBtn.style.marginTop = '8px';
    solveHelpBtn.innerText = '✨ Ordenar Piezas Mágicamente';
    solveHelpBtn.addEventListener('click', () => {
      tiles = Array.from({ length: totalTiles }, (_, i) => i);
      renderBoard();
      checkWin();
    });
    wrapper.appendChild(solveHelpBtn);

    container.appendChild(wrapper);
  },

  // --------------------------------------------------------------------------
  // 2. CRUCIGRAMA DE PAREJA
  // --------------------------------------------------------------------------
  renderCrossword: function(dayData, container, onComplete) {
    const clues = dayData.gameData.clues || [];
    const wrapper = document.createElement('div');
    wrapper.className = 'crossword-container';

    // Determinar tamaño de la grilla
    let maxRow = 3;
    let maxCol = 6;
    clues.forEach(c => {
      const len = c.answer.length;
      if (c.direction === 'across') {
        maxCol = Math.max(maxCol, c.col + len);
        maxRow = Math.max(maxRow, c.row + 1);
      } else {
        maxRow = Math.max(maxRow, c.row + len);
        maxCol = Math.max(maxCol, c.col + 1);
      }
    });

    const grid = document.createElement('div');
    grid.className = 'crossword-grid';
    grid.style.gridTemplateColumns = `repeat(${maxCol}, 36px)`;

    // Mapa de casillas
    const cellsMap = {};
    for (let r = 0; r < maxRow; r++) {
      for (let c = 0; c < maxCol; c++) {
        cellsMap[`${r},${c}`] = { char: null, number: null };
      }
    }

    clues.forEach(clue => {
      for (let i = 0; i < clue.answer.length; i++) {
        const r = clue.direction === 'across' ? clue.row : clue.row + i;
        const c = clue.direction === 'across' ? clue.col + i : clue.col;
        const key = `${r},${c}`;
        cellsMap[key].char = clue.answer[i];
        if (i === 0) {
          cellsMap[key].number = clue.number;
        }
      }
    });

    const inputs = [];

    for (let r = 0; r < maxRow; r++) {
      for (let c = 0; c < maxCol; c++) {
        const cellInfo = cellsMap[`${r},${c}`];
        const cellEl = document.createElement('div');
        cellEl.className = 'cw-cell';

        if (cellInfo.char) {
          if (cellInfo.number) {
            const numEl = document.createElement('span');
            numEl.className = 'cw-number';
            numEl.innerText = cellInfo.number;
            cellEl.appendChild(numEl);
          }

          const input = document.createElement('input');
          input.className = 'cw-input';
          input.maxLength = 1;
          input.dataset.answer = cellInfo.char;
          input.dataset.row = r;
          input.dataset.col = c;

          input.addEventListener('input', (e) => {
            input.value = input.value.toUpperCase();
            checkCrossword();
            // Auto avanzar al siguiente input
            if (input.value) {
              const next = inputs[inputs.indexOf(input) + 1];
              if (next) next.focus();
            }
          });

          inputs.push(input);
          cellEl.appendChild(input);
        } else {
          cellEl.classList.add('empty');
        }
        grid.appendChild(cellEl);
      }
    }

    wrapper.appendChild(grid);

    // Lista de Pistas
    const cluesBox = document.createElement('div');
    cluesBox.className = 'cw-clues-list';
    cluesBox.innerHTML = '<strong>Pistas:</strong>';
    const ul = document.createElement('ul');
    ul.style.listStyle = 'none';
    ul.style.paddingLeft = '0';
    ul.style.marginTop = '6px';

    clues.forEach(c => {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${c.number}.</strong> (${c.direction === 'across' ? 'Horizontal' : 'Vertical'}): ${c.clue}`;
      ul.appendChild(li);
    });
    cluesBox.appendChild(ul);
    wrapper.appendChild(cluesBox);

    function checkCrossword() {
      const allFilled = inputs.every(inp => inp.value.trim().length === 1);
      if (allFilled) {
        const allCorrect = inputs.every(inp => inp.value.toUpperCase() === inp.dataset.answer);
        if (allCorrect) {
          inputs.forEach(inp => {
            inp.style.color = '#28a745';
            inp.disabled = true;
          });
          setTimeout(onComplete, 500);
        }
      }
    }

    container.appendChild(wrapper);
  },

  // --------------------------------------------------------------------------
  // 3. RASPADITO DIGITAL (Scratch-off)
  // --------------------------------------------------------------------------
  renderScratch: function(dayData, container, onComplete) {
    const secretText = dayData.gameData?.secretText || '¡Te amo con todo mi corazón! 🎄✨';
    const coverColor = dayData.gameData?.coverColor || '#c59b27';

    const wrapper = document.createElement('div');
    wrapper.className = 'scratch-container';

    const secretBox = document.createElement('div');
    secretBox.className = 'scratch-secret';
    secretBox.innerText = secretText;
    wrapper.appendChild(secretBox);

    const canvas = document.createElement('canvas');
    canvas.className = 'scratch-canvas';
    canvas.width = 320;
    canvas.height = 180;
    wrapper.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    
    // Pintar la capa dorada de raspar con textura
    ctx.fillStyle = coverColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 15px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ RASPA AQUÍ CON TU DEDO O RATÓN ✨', canvas.width / 2, canvas.height / 2 + 5);

    let isDrawing = false;
    let completed = false;

    function scratch(e) {
      if (!isDrawing || completed) return;
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();

      checkScratchedPercent();
    }

    function checkScratchedPercent() {
      // Verificar cada ciertos eventos
      if (Math.random() > 0.4) return;
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;
      let transparentCount = 0;
      for (let i = 3; i < pixels.length; i += 16) {
        if (pixels[i] === 0) transparentCount++;
      }
      const totalSampled = pixels.length / 16;
      if (transparentCount / totalSampled > 0.45 && !completed) {
        completed = true;
        canvas.style.transition = 'opacity 0.6s ease';
        canvas.style.opacity = '0';
        setTimeout(() => {
          canvas.remove();
          onComplete();
        }, 600);
      }
    }

    canvas.addEventListener('mousedown', () => isDrawing = true);
    window.addEventListener('mouseup', () => isDrawing = false);
    canvas.addEventListener('mousemove', scratch);

    canvas.addEventListener('touchstart', (e) => {
      isDrawing = true;
      scratch(e);
    }, { passive: true });
    window.addEventListener('touchend', () => isDrawing = false);
    canvas.addEventListener('touchmove', scratch, { passive: true });

    container.appendChild(wrapper);
  },

  // --------------------------------------------------------------------------
  // 4. JUEGO DE MEMORIA (Matching Pairs)
  // --------------------------------------------------------------------------
  renderMemory: function(dayData, container, onComplete) {
    const icons = dayData.gameData.cards || ['🎄', '☕', '❤️', '❄️', '🎁', '✨'];
    const deck = [...icons, ...icons].sort(() => Math.random() - 0.5);

    const grid = document.createElement('div');
    grid.className = 'memory-grid';

    let flippedCards = [];
    let matchedPairs = 0;
    let lockBoard = false;

    deck.forEach((symbol, index) => {
      const card = document.createElement('div');
      card.className = 'memory-card';
      card.dataset.symbol = symbol;
      card.dataset.index = index;
      card.innerText = '❄️';

      card.addEventListener('click', () => {
        if (lockBoard || card.classList.contains('flipped') || card.classList.contains('matched')) return;

        card.classList.add('flipped');
        card.innerText = symbol;
        flippedCards.push(card);

        if (flippedCards.length === 2) {
          lockBoard = true;
          const [c1, c2] = flippedCards;

          if (c1.dataset.symbol === c2.dataset.symbol) {
            c1.classList.add('matched');
            c2.classList.add('matched');
            matchedPairs++;
            flippedCards = [];
            lockBoard = false;

            if (matchedPairs === icons.length) {
              setTimeout(onComplete, 600);
            }
          } else {
            setTimeout(() => {
              c1.classList.remove('flipped');
              c1.innerText = '❄️';
              c2.classList.remove('flipped');
              c2.innerText = '❄️';
              flippedCards = [];
              lockBoard = false;
            }, 800);
          }
        }
      });

      grid.appendChild(card);
    });

    container.appendChild(grid);
  },

  // --------------------------------------------------------------------------
  // 5. CARTA CON SELLO DE LACRE PARA ROMPER
  // --------------------------------------------------------------------------
  renderWaxLetter: function(dayData, container, onComplete) {
    const envelopeTitle = dayData.gameData?.envelopeTitle || 'Para ti con todo mi amor';
    const sealColor = dayData.gameData?.sealColor || '#8b0000';

    const area = document.createElement('div');
    area.className = 'wax-break-area';

    const titleEl = document.createElement('h4');
    titleEl.style.fontFamily = "'Playfair Display', serif";
    titleEl.style.color = '#382618';
    titleEl.innerText = envelopeTitle;
    area.appendChild(titleEl);

    const hint = document.createElement('p');
    hint.style.fontSize = '0.85rem';
    hint.style.color = '#6b533d';
    hint.innerText = 'Toca el sello de cera 3 veces para romperlo y desdoblar la carta:';
    area.appendChild(hint);

    const seal = document.createElement('div');
    seal.className = 'big-wax-seal';
    seal.style.background = `radial-gradient(circle at 35% 35%, ${sealColor}, #3b0606)`;
    seal.innerHTML = '💌';
    
    let taps = 0;
    seal.addEventListener('click', () => {
      taps++;
      seal.style.transform = `scale(${1 - taps * 0.08}) rotate(${taps * 6}deg)`;

      if (taps === 1) {
        hint.innerText = '💥 ¡Crack! El sello empieza a abrirse... (Faltan 2 toques)';
      } else if (taps === 2) {
        hint.innerText = '💥 ¡Casi abierto! Un toque más...';
      } else if (taps >= 3) {
        seal.innerHTML = '✨';
        seal.style.boxShadow = '0 0 25px #d4af37';
        hint.innerText = '❤️ ¡Sello roto con éxito!';
        setTimeout(onComplete, 500);
      }
    });

    area.appendChild(seal);
    container.appendChild(area);
  },

  // --------------------------------------------------------------------------
  // 6. LA RULETA NAVIDEÑA (Alta nitidez, leyenda legible y resultado exacto)
  // --------------------------------------------------------------------------
  renderWheel: function(dayData, container, onComplete) {
    const options = dayData.gameData.options || [
      "Paseo con luces 🌟",
      "Chocolate caliente 🍫",
      "Cena con velas 🕯️",
      "Maratón de pelis 🎬",
      "Noche de masajes 💆",
      "Postre juntos 🍰"
    ];

    function extractEmoji(str) {
      const match = str.match(/(\p{Emoji_Presentation}|\p{Extended_Pictographic})/gu);
      return match ? match[match.length - 1] : '🎁';
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'wheel-wrapper';

    const wheelContainer = document.createElement('div');
    wheelContainer.className = 'wheel-container';

    const pointer = document.createElement('div');
    pointer.className = 'wheel-pointer';
    pointer.innerText = '🔻';
    wheelContainer.appendChild(pointer);

    // Canvas en alta resolución (Retina 2x para iPhone)
    const displaySize = 250;
    const dpr = 2;
    const canvas = document.createElement('canvas');
    canvas.className = 'wheel-canvas';
    canvas.width = displaySize * dpr;
    canvas.height = displaySize * dpr;
    canvas.style.width = `${displaySize}px`;
    canvas.style.height = `${displaySize}px`;
    wheelContainer.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const center = displaySize / 2;
    const outerRadius = center - 6;
    const sliceRadius = outerRadius - 8;
    const totalSlices = options.length;
    const arc = (2 * Math.PI) / totalSlices;
    const colors = ['#8e1b29', '#1b4332', '#b88a1e', '#5e1422', '#2d6a4f', '#8c5a32'];

    // Marco dorado exterior
    ctx.beginPath();
    ctx.arc(center, center, outerRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#d4af37';
    ctx.fill();

    // Dibujar los sectores con número grande y emoji nítido
    for (let i = 0; i < totalSlices; i++) {
      const startAngle = i * arc;
      const midAngle = startAngle + arc / 2;

      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.arc(center, center, sliceRadius, startAngle, startAngle + arc);
      ctx.closePath();
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#f3e5ab';
      ctx.stroke();

      // Emoji grande cerca del borde exterior
      const emoji = extractEmoji(options[i]);
      const emojiDist = sliceRadius * 0.72;
      const ex = center + Math.cos(midAngle) * emojiDist;
      const ey = center + Math.sin(midAngle) * emojiDist;
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(midAngle + Math.PI / 2);
      ctx.font = '24px Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(emoji, 0, 0);
      ctx.restore();

      // Círculo con el número de opción (1..6) muy legible
      const numDist = sliceRadius * 0.40;
      const nx = center + Math.cos(midAngle) * numDist;
      const ny = center + Math.sin(midAngle) * numDist;
      ctx.beginPath();
      ctx.arc(nx, ny, 12, 0, Math.PI * 2);
      ctx.fillStyle = '#fdf8ee';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#d4af37';
      ctx.stroke();

      ctx.fillStyle = '#2b1810';
      ctx.font = 'bold 12px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), nx, ny + 0.5);
    }

    // Luces decorativas en el borde dorado
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const lx = center + Math.cos(a) * (outerRadius - 4);
      const ly = center + Math.sin(a) * (outerRadius - 4);
      ctx.beginPath();
      ctx.arc(lx, ly, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? '#fffbe6' : '#ffe066';
      ctx.fill();
    }

    // Centro dorado de la ruleta
    ctx.beginPath();
    ctx.arc(center, center, 20, 0, Math.PI * 2);
    ctx.fillStyle = '#fdf8ee';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#d4af37';
    ctx.stroke();
    ctx.font = '18px Apple Color Emoji, Segoe UI Emoji, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🎄', center, center + 1);

    wrapper.appendChild(wheelContainer);

    // Banner de resultado ganador (oculto hasta que pare de girar)
    const resultBanner = document.createElement('div');
    resultBanner.className = 'wheel-result-banner hidden';
    wrapper.appendChild(resultBanner);

    // Botones de acción
    const actionsRow = document.createElement('div');
    actionsRow.className = 'wheel-actions-row';

    const spinBtn = document.createElement('button');
    spinBtn.className = 'spin-wheel-btn';
    spinBtn.innerText = '🎡 ¡Girar Ruleta!';
    actionsRow.appendChild(spinBtn);

    const continueBtn = document.createElement('button');
    continueBtn.className = 'primary-btn hidden';
    continueBtn.innerText = '🎁 Ver mi recompensa ✨';
    actionsRow.appendChild(continueBtn);

    wrapper.appendChild(actionsRow);

    // Leyenda clara y legible con todas las opciones numeradas
    const legendGrid = document.createElement('div');
    legendGrid.className = 'wheel-legend-grid';
    const legendItems = [];

    options.forEach((optText, i) => {
      const item = document.createElement('div');
      item.className = 'wheel-legend-item';

      const badge = document.createElement('span');
      badge.className = 'wheel-legend-num';
      badge.style.backgroundColor = colors[i % colors.length];
      badge.innerText = String(i + 1);

      const label = document.createElement('span');
      label.className = 'wheel-legend-text';
      label.innerText = optText;

      item.appendChild(badge);
      item.appendChild(label);
      legendGrid.appendChild(item);
      legendItems.push(item);
    });

    wrapper.appendChild(legendGrid);

    let isSpinning = false;
    let currentRotation = 0;

    spinBtn.addEventListener('click', () => {
      if (isSpinning) return;
      isSpinning = true;
      spinBtn.disabled = true;
      spinBtn.innerText = '✨ Girando...';
      resultBanner.classList.add('hidden');
      continueBtn.classList.add('hidden');
      legendItems.forEach(el => el.classList.remove('winner'));

      // Elegir un ganador exacto y calcular el ángulo preciso para que quede bajo 🔻 (270°)
      const winnerIndex = Math.floor(Math.random() * totalSlices);
      const sliceDeg = 360 / totalSlices;
      const sliceCenterDeg = winnerIndex * sliceDeg + sliceDeg / 2;
      const jitter = (Math.random() - 0.5) * (sliceDeg * 0.45);
      const targetMod = ((270 - sliceCenterDeg + jitter) % 360 + 360) % 360;

      const baseFullSpins = Math.floor(currentRotation / 360) * 360 + 360 * 5;
      currentRotation = baseFullSpins + targetMod;
      canvas.style.transform = `rotate(${currentRotation}deg)`;

      setTimeout(() => {
        isSpinning = false;
        const winnerText = options[winnerIndex];

        // Guardar el plan elegido para mostrarlo también en el modal de recompensa
        try {
          const saved = JSON.parse(localStorage.getItem('adviento_wheel_results_v1') || '{}');
          saved[dayData.day] = winnerText;
          localStorage.setItem('adviento_wheel_results_v1', JSON.stringify(saved));
        } catch (_) {}

        // Resaltar la opción ganadora en la leyenda y mostrar el banner
        legendItems[winnerIndex].classList.add('winner');
        resultBanner.innerHTML = `
          <span class="wheel-result-label">🎉 ¡Salió elegido (#${winnerIndex + 1})! 🎉</span>
          <strong class="wheel-result-value">${winnerText}</strong>
        `;
        resultBanner.classList.remove('hidden');

        spinBtn.disabled = false;
        spinBtn.innerText = '🔄 Girar otra vez';
        spinBtn.classList.add('secondary-spin');
        continueBtn.classList.remove('hidden');
      }, 4150);
    });

    continueBtn.addEventListener('click', () => {
      onComplete();
    });

    container.appendChild(wrapper);
  },

  // --------------------------------------------------------------------------
  // 7. WORDLE DE PAREJA
  // --------------------------------------------------------------------------
  renderWordle: function(dayData, container, onComplete) {
    const targetWord = (dayData.gameData.secretWord || 'MAGIA').toUpperCase();
    const wordLen = targetWord.length;
    const maxAttempts = 5;

    const wrapper = document.createElement('div');
    wrapper.style.display = 'flex';
    wrapper.style.flexDirection = 'column';
    wrapper.style.alignItems = 'center';

    const hint = document.createElement('p');
    hint.style.fontSize = '0.85rem';
    hint.style.color = '#5b4735';
    hint.style.marginBottom = '10px';
    hint.innerText = `Pista: "${dayData.gameData.hint || 'Palabra especial para nosotros'}" (${wordLen} letras)`;
    wrapper.appendChild(hint);

    const board = document.createElement('div');
    board.className = 'wordle-board';

    const rows = [];
    for (let r = 0; r < maxAttempts; r++) {
      const row = document.createElement('div');
      row.className = 'wordle-row';
      const cells = [];
      for (let c = 0; c < wordLen; c++) {
        const cell = document.createElement('div');
        cell.className = 'wordle-cell';
        row.appendChild(cell);
        cells.push(cell);
      }
      board.appendChild(row);
      rows.push(cells);
    }
    wrapper.appendChild(board);

    // Input y botón de envío
    const inputRow = document.createElement('div');
    inputRow.style.display = 'flex';
    inputRow.style.gap = '8px';
    inputRow.style.marginTop = '10px';

    const input = document.createElement('input');
    input.type = 'text';
    input.maxLength = wordLen;
    input.placeholder = `${wordLen} letras...`;
    input.style.textTransform = 'uppercase';
    input.style.padding = '8px 12px';
    input.style.borderRadius = '8px';
    input.style.border = '2px solid #b8a287';
    input.style.fontWeight = 'bold';
    input.style.textAlign = 'center';
    input.style.width = '140px';

    const submitBtn = document.createElement('button');
    submitBtn.className = 'mini-btn';
    submitBtn.innerText = 'Probar';

    let currentAttempt = 0;

    function handleGuess() {
      const guess = input.value.trim().toUpperCase();
      if (guess.length !== wordLen) {
        alert(`Ingresa una palabra de ${wordLen} letras.`);
        return;
      }

      const currentRow = rows[currentAttempt];
      for (let i = 0; i < wordLen; i++) {
        currentRow[i].innerText = guess[i];
        if (guess[i] === targetWord[i]) {
          currentRow[i].classList.add('correct');
        } else if (targetWord.includes(guess[i])) {
          currentRow[i].classList.add('present');
        } else {
          currentRow[i].classList.add('absent');
        }
      }

      input.value = '';

      if (guess === targetWord) {
        input.disabled = true;
        submitBtn.disabled = true;
        setTimeout(onComplete, 800);
      } else {
        currentAttempt++;
        if (currentAttempt >= maxAttempts) {
          // Mostrar la palabra para no frustrar
          setTimeout(() => {
            alert(`¡Casi! La palabra era: ${targetWord}. ¡Disfruta tu recompensa!`);
            onComplete();
          }, 500);
        }
      }
    }

    submitBtn.addEventListener('click', handleGuess);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleGuess();
    });

    inputRow.appendChild(input);
    inputRow.appendChild(submitBtn);
    wrapper.appendChild(inputRow);

    container.appendChild(wrapper);
  },

  // --------------------------------------------------------------------------
  // 8. TRIVIA ROMÁNTICA
  // --------------------------------------------------------------------------
  renderTrivia: function(dayData, container, onComplete) {
    const data = dayData.gameData;
    const box = document.createElement('div');
    box.className = 'trivia-box';

    const q = document.createElement('p');
    q.className = 'trivia-question';
    q.innerText = data.question;
    box.appendChild(q);

    data.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'trivia-option-btn';
      btn.innerText = optText;

      btn.addEventListener('click', () => {
        if (idx === data.correctIndex) {
          btn.classList.add('correct');
          if (data.explanation) {
            const exp = document.createElement('p');
            exp.style.fontSize = '0.85rem';
            exp.style.color = '#2e7d32';
            exp.style.marginTop = '8px';
            exp.innerText = `✨ ${data.explanation}`;
            box.appendChild(exp);
          }
          setTimeout(onComplete, 800);
        } else {
          btn.classList.add('wrong');
          btn.innerText = `${optText} ❌ (¡Intenta otra!)`;
        }
      });

      box.appendChild(btn);
    });

    container.appendChild(box);
  },

  // --------------------------------------------------------------------------
  // 9. EL TOCADISCOS / VINILO VINTAGE
  // --------------------------------------------------------------------------
  renderRecord: function(dayData, container, onComplete) {
    const wrapper = document.createElement('div');
    wrapper.style.display = 'flex';
    wrapper.style.flexDirection = 'column';
    wrapper.style.alignItems = 'center';
    wrapper.style.gap = '14px';

    const turntable = document.createElement('div');
    turntable.style.width = '200px';
    turntable.style.height = '200px';
    turntable.style.borderRadius = '50%';
    turntable.style.background = 'radial-gradient(circle, #333 0%, #111 60%, #000 100%)';
    turntable.style.boxShadow = '0 8px 24px rgba(0,0,0,0.5), inset 0 0 10px rgba(255,255,255,0.1)';
    turntable.style.display = 'flex';
    turntable.style.justifyContent = 'center';
    turntable.style.alignItems = 'center';
    turntable.style.cursor = 'pointer';
    turntable.style.transition = 'transform 3s linear';

    const centerLabel = document.createElement('div');
    centerLabel.style.width = '70px';
    centerLabel.style.height = '70px';
    centerLabel.style.borderRadius = '50%';
    centerLabel.style.background = 'radial-gradient(circle, #841824 0%, #4a0d16 100%)';
    centerLabel.style.border = '2px solid #d4af37';
    centerLabel.style.display = 'flex';
    centerLabel.style.justifyContent = 'center';
    centerLabel.style.alignItems = 'center';
    centerLabel.style.color = '#fff';
    centerLabel.style.fontSize = '1.3rem';
    centerLabel.innerHTML = '🎶';
    turntable.appendChild(centerLabel);

    const playBtn = document.createElement('button');
    playBtn.className = 'primary-btn';
    playBtn.innerText = '▶ Colocar aguja y escuchar';

    let playing = false;
    function startVinyl() {
      if (playing) return;
      playing = true;
      turntable.style.animation = 'spinVinyl 2s infinite linear';
      playBtn.innerText = '✨ Reproduciendo nuestra melodía...';
      playBtn.disabled = true;
      setTimeout(onComplete, 1200);
    }

    turntable.addEventListener('click', startVinyl);
    playBtn.addEventListener('click', startVinyl);

    // Añadir estilo de rotación en vivo
    const styleTag = document.createElement('style');
    styleTag.innerHTML = `
      @keyframes spinVinyl {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(styleTag);

    wrapper.appendChild(turntable);
    wrapper.appendChild(playBtn);
    container.appendChild(wrapper);
  }
};
