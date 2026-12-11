// skaliert das komplette Spiel (Canvas + alle Overlays) passend zum Bildschirm
// das Spiel bleibt intern immer 720x480, es wird nur als Ganzes vergrößert/verkleinert
const GAME_WIDTH = 720;
const GAME_HEIGHT = 480;
const MAX_GAME_SCALE = 2;      // auf großen Bildschirmen höchstens doppelt so groß
const SCREEN_PADDING = 16;     // Mindestabstand zum Fensterrand

// im Vollbild füllt das Spiel den ganzen Bildschirm: kein Rand, keine Größenbegrenzung
function fitGameToScreen() {
    let frame = document.getElementById('gameFrame');
    let isFullscreen = !!document.fullscreenElement;
    let padding = isFullscreen ? 0 : SCREEN_PADDING;
    let maxScale = isFullscreen ? Infinity : MAX_GAME_SCALE;
    let availableWidth = window.innerWidth - padding * 2;
    let availableHeight = window.innerHeight - padding * 2;
    let scale = Math.min(availableWidth / GAME_WIDTH, availableHeight / GAME_HEIGHT, maxScale);
    scale = Math.max(scale, 0.1);
    document.getElementById('gameContainer').style.transform = `scale(${scale})`;
    frame.style.width = `${GAME_WIDTH * scale}px`;
    frame.style.height = `${GAME_HEIGHT * scale}px`;
}

window.addEventListener('resize', fitGameToScreen);
window.addEventListener('orientationchange', fitGameToScreen);
window.addEventListener('load', fitGameToScreen);

/**
 * Schaltet den Vollbildmodus für die ganze Seite ein oder aus (Schalter im Optionsmenü).
 * @param {boolean} isEnabled - true = Vollbild an
 */
function setFullscreen(isEnabled) {
    if (isEnabled && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(syncFullscreenToggle);   // z. B. vom Browser verweigert
    } else if (!isEnabled && document.fullscreenElement) {
        document.exitFullscreen();
    }
}

// der Schalter zeigt immer den echten Zustand, auch wenn Vollbild per Esc oder F11 verlassen wird
function syncFullscreenToggle() {
    document.getElementById('fullscreenToggle').checked = !!document.fullscreenElement;
}

document.addEventListener('fullscreenchange', () => {
    fitGameToScreen();
    syncFullscreenToggle();
});
