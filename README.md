# 🎄 Álbum de Adviento Navideño & Romántico ✨

Un calendario de adviento web interactivo diseñado como un **álbum de recuerdos físico (scrapbook)** con estética acogedora, luces navideñas, música suave y sobres con lacre 3D. Cada día incluye un minijuego táctil y desbloquea una recompensa multimedia personalizada (polaroids con fotos, frases manuscritas, notas de voz, videos y cupones canjeables).

---

## 🌟 Características

1. **Diseño Físico & Táctil (Skeuomorphic):**
   * Portada 3D encuadernada en terciopelo y lazos que se abre con un clic.
   * Páginas interiores con textura de papel artesanal, sellos y sobres con lacre.
   * Luces navideñas parpadeantes y efecto de nieve suave en segundo plano.
   * Audio ambiental navideño (caja de música / villancico suave) con botón de encendido/apagado.

2. **24 Días de Minijuegos Variados:**
   * 🧩 **Rompecabezas de Foto (Jigsaw / Slider):** Desliza e intercambia piezas para armar su foto.
   * ✏️ **Crucigrama de Pareja:** Pistas personalizadas sobre su historia.
   * 🪙 **Raspadito Digital:** Raspa la superficie dorada con el cursor o el dedo.
   * 🃏 **Juego de Memoria:** Encuentra los pares de sus momentos e iconos navideños.
   * 💌 **Carta con Sello de Lacre:** Toca el sello de cera 3 veces para romperlo y desdoblar la carta.
   * 🎡 **Ruleta Navideña:** Gira para elegir el plan de la noche.
   * 🔤 **Wordle de Pareja:** Adivina la palabra secreta de 5 letras.
   * ❓ **Trivia Cómplice:** Preguntas divertidas sobre quién es más probable que...
   * 🎶 **El Tocadiscos Retro:** Coloca la aguja en el vinilo para reproducir una melodía.

3. **Recompensas Multimedia:**
   * 📸 **Fotos estilo Polaroid:** Con fecha y dedicatoria manuscrita.
   * 🎙️ **Reproductor de Audio Personalizado:** Ideal para notas de voz o canciones especiales.
   * 🎥 **Reproductor de Video:** Para clips cortos o recopilaciones de recuerdos.
   * 🎟️ **Cupones Canjeables:** Con botón "Canjear Cupón" que guarda el estado.

4. **Sistema Anti-Trampa & Guardado Automático:**
   * Los días futuros no se pueden abrir y muestran un mensaje tierno invitando a esperar.
   * El progreso se guarda automáticamente en `localStorage`.

5. **🛠️ Modo Creador / Pruebas:**
   * En la esquina superior derecha encontrarás el botón **⚙️ Modo Pruebas**.
   * Te permite desbloquear los 24 días de golpe o simular cualquier día de diciembre para probar todos los juegos y fotos antes de compartirlo.

---

## 🚀 Cómo Ejecutarlo

1. **Opción Rápida:**
   Haz doble clic sobre el archivo `index.html` en tu explorador de archivos para abrirlo en cualquier navegador (Chrome, Safari, Firefox, Edge).

2. **Opción Servidor Local (Recomendado):**
   Abre una terminal en esta carpeta y ejecuta:
   ```bash
   python3 -m http.server 8000
   ```
   Luego abre en tu navegador: [http://localhost:8000](http://localhost:8000)

---

## 🎨 Cómo Personalizarlo con tus Fotos y Audios

Todo se edita cómodamente en el archivo **`daysData.js`**:

1. **Cambiar Nombres:**
   En la cabecera de `daysData.js`, cambia:
   ```javascript
   coupleNames: "Nombres de Ustedes",
   subtitle: "Nuestra historia día a día hasta Navidad 🎄",
   ```

2. **Poner tus Propias Fotos:**
   * Guarda tus fotos en la carpeta `assets/images/` (ejemplo: `foto1.jpg`, `foto2.jpg`).
   * En `daysData.js`, cambia la propiedad `photoUrl`:
     ```javascript
     photoUrl: "assets/images/foto1.jpg",
     ```

3. **Poner tus Grabaciones de Voz o Canciones:**
   * Guarda tus audios (.mp3) en `assets/audio/` (ejemplo: `audio1.mp3`).
   * En `daysData.js`:
     ```javascript
     audioUrl: "assets/audio/audio1.mp3",
     audioTitle: "Lo que más me gusta de ti ❤️",
     ```

4. **Poner tus Videos:**
   * Guarda tus videos (.mp4) en `assets/video/` (ejemplo: `video1.mp4`).
   * En `daysData.js`:
     ```javascript
     videoUrl: "assets/video/video1.mp4",
     ```

---

## 📱 Experiencia en iPhone (PWA & Instalación)

La web está optimizada al 100% para Safari en iPhone:
* **Sin barras de navegación:** Se comporta como una app nativa gracias al modo `standalone`.
* **Soporte de Dynamic Island y Notch:** Respeta las zonas seguras (`safe-area-inset`).
* **Gestos táctiles (Swipe):** Puedes deslizar con el dedo a la izquierda o derecha sobre el álbum para pasar entre la página de los días 1-12 y los días 13-24.
* **Juegos táctiles adaptados:** El raspadito no mueve la pantalla (`touch-action: none`) y los inputs no hacen auto-zoom molesto en Safari.

### ¿Cómo guardarlo en la pantalla de inicio del iPhone?
1. Abre el enlace de la web en **Safari**.
2. Toca el botón **Compartir** (el icono de un cuadrado con una flecha hacia arriba `⎋` en la barra inferior de Safari).
3. Desliza hacia abajo y selecciona **"Añadir a pantalla de inicio" ⊞** (Add to Home Screen).
4. Elige el nombre (por ejemplo: *"Adviento ❤️"*) y pulsa **Añadir**.
5. ¡Listo! Se creará un icono con sello de cera navideño en la pantalla de inicio y se abrirá a pantalla completa.

---

## 🌐 Cómo Compartirlo con tu Pareja

Para que pueda abrirlo desde su teléfono en cualquier lugar:
* **Vercel / Netlify Drop:** Simplemente arrastra la carpeta `calendario-adviento` a [app.netlify.com/drop](https://app.netlify.com/drop) para obtener un enlace público gratuito al instante.
* **GitHub Pages:** Súbelo a un repositorio público en GitHub y activa Pages en la configuración.
