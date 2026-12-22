<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RidgeFlow BMX</title>
  <link rel="stylesheet" href="style.css" />
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
</head>
<body>
  <canvas id="game-canvas"></canvas>

  <!-- Panel Multijugador (arriba izquierda) -->
  <div id="mp-panel" class="hud-card">
    <div class="mp-row">
      <button id="btn-create-room" class="btn-small">Crear sala</button>
      <input id="input-room-code" type="text" maxlength="6" placeholder="CÓDIGO" />
      <button id="btn-join-room" class="btn-small">Unirse</button>
    </div>
    <div id="mp-status" class="mp-status">Modo solitario</div>
  </div>

  <!-- HUD Principal -->
  <div id="hud-top-right" class="hud-card">
    <div class="stat"><span class="label">MONEDAS</span><span id="ui-coins" class="value gold">0</span></div>
    <div class="stat"><span class="label">VEL</span><span id="ui-speed" class="value">0 km/h</span></div>
    <div class="stat">
      <span class="label">TURBO</span>
      <div class="bar-bg"><div id="ui-turbo-bar" class="bar-fill"></div></div>
    </div>
    <div class="hud-actions">
      <button id="btn-open-shop" class="btn-small">Tienda (T)</button>
      <button id="btn-open-pause" class="btn-small">Pausa (Esc)</button>
    </div>
  </div>

  <!-- Brújula hacia el anillo de carrera más cercano -->
  <div id="compass-container">
    <div id="compass-arrow">▲</div>
    <div id="compass-dist">Carrera: -- m</div>
  </div>

  <!-- Feedback de trucos (discreto, arriba centro) -->
  <div id="trick-feed">
    <div id="trick-name"></div>
    <div id="trick-score"></div>
  </div>

  <!-- Indicador radial de entrada a carrera -->
  <div id="race-ring-loader" class="hidden">
    <svg width="84" height="84" viewBox="0 0 84 84">
      <circle cx="42" cy="42" r="36" stroke="rgba(255,255,255,0.2)" stroke-width="6" fill="rgba(10,12,16,0.55)" />
      <circle id="race-ring-progress" cx="42" cy="42" r="36" stroke="#ff9800" stroke-width="6" fill="none"
        stroke-dasharray="226.2" stroke-dashoffset="226.2" transform="rotate(-90 42 42)" />
    </svg>
    <div id="race-ring-text">5.0</div>
  </div>

  <!-- Cuenta atrás y HUD de carrera -->
  <div id="race-countdown" class="hidden">3</div>
  <div id="race-hud" class="hud-card hidden">
    <div id="race-pos">POS 1/6</div>
    <div id="race-cp">ARO 0/8</div>
    <div id="race-time">0.0s</div>
  </div>

  <!-- Notificaciones breves -->
  <div id="toast" class="hidden"></div>

  <!-- Menú Tienda -->
  <div id="modal-shop" class="modal hidden">
    <div class="modal-box">
      <h2>Tienda de Bicicletas</h2>
      <p class="subtitle">Tus monedas: <strong id="shop-coins" class="gold">0</strong></p>
      <div id="shop-list" class="shop-grid"></div>
      <div class="modal-footer">
        <button id="btn-close-shop" class="btn-primary">Cerrar</button>
      </div>
    </div>
  </div>

  <!-- Menú Pausa -->
  <div id="modal-pause" class="modal hidden">
    <div class="modal-box narrow">
      <h2>Pausa</h2>
      <div class="controls-mini">
        <div><b>W/S o ↑/↓</b> Acelerar / Freno trasero</div>
        <div><b>Shift</b> Freno delantero</div>
        <div><b>A/D o ←/→</b> Girar / Roll-Yaw aéreo</div>
        <div><b>Espacio</b> Bunny Hop (mantener = más alto)</div>
        <div><b>Q / E</b> Manual / Transferencia de peso</div>
        <div><b>J / K / L</b> Trucos en el aire (Tailwhip / Barspin / Flip)</div>
        <div><b>F</b> Turbo (con bici Apex Turbo)</div>
        <div><b>T</b> Tienda · <b>R</b> Reaparecer</div>
      </div>
      <div class="modal-footer">
        <button id="btn-resume" class="btn-primary">Continuar</button>
        <button id="btn-respawn" class="btn-small">Reaparecer</button>
      </div>
    </div>
  </div>

  <!-- Pantalla Fin de Carrera -->
  <div id="modal-race-end" class="modal hidden">
    <div class="modal-box narrow">
      <h2 id="race-end-title">¡Carrera terminada!</h2>
      <p id="race-end-desc"></p>
      <div id="race-results" class="results-list"></div>
      <div class="modal-footer">
        <button id="btn-close-race-end" class="btn-primary">Volver a explorar</button>
      </div>
    </div>
  </div>

  <script type="module" src="game.js"></script>
</body>
</html>
