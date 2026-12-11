// misst die Bilder pro Sekunde der ganzen Seite (Menü und Spiel) und zeigt sie oben rechts an
// sichtbar nur mit der Option "FPS anzeigen" (menu.js, applySettings)
const FPS_UPDATE_INTERVAL = 500;   // ms, so oft wird der angezeigte Wert erneuert

let fpsFrameCount = 0;
let fpsLastUpdate = performance.now();

function updateFpsCounter(now) {
    fpsFrameCount++;
    let elapsed = now - fpsLastUpdate;
    if (elapsed >= FPS_UPDATE_INTERVAL) {
        let fps = Math.round(fpsFrameCount * 1000 / elapsed);
        document.getElementById('fpsCounter').textContent = `${fps} FPS`;
        fpsFrameCount = 0;
        fpsLastUpdate = now;
    }
    requestAnimationFrame(updateFpsCounter);
}

requestAnimationFrame(updateFpsCounter);
