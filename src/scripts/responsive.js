// skaliert das komplette Spiel (Canvas + alle Overlays) passend zum Bildschirm
// das Spiel bleibt intern immer 720x480, es wird nur als Ganzes vergrößert/verkleinert
const GAME_WIDTH = 720;
const GAME_HEIGHT = 480;
const MAX_GAME_SCALE = 2;      // auf großen Bildschirmen höchstens doppelt so groß
const SCREEN_PADDING = 16;     // Mindestabstand zum Fensterrand

function fitGameToScreen() {
    let frame = document.getElementById('gameFrame');
    let availableWidth = window.innerWidth - SCREEN_PADDING * 2;
    let availableHeight = window.innerHeight - frame.getBoundingClientRect().top - SCREEN_PADDING;
    let scale = Math.min(availableWidth / GAME_WIDTH, availableHeight / GAME_HEIGHT, MAX_GAME_SCALE);
    scale = Math.max(scale, 0.1);
    document.getElementById('gameContainer').style.transform = `scale(${scale})`;
    frame.style.width = `${GAME_WIDTH * scale}px`;
    frame.style.height = `${GAME_HEIGHT * scale}px`;
}

window.addEventListener('resize', fitGameToScreen);
window.addEventListener('orientationchange', fitGameToScreen);
window.addEventListener('load', fitGameToScreen);
