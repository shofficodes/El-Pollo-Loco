let arcadeSelectedIndex = 0;
let isArcadeStarting = false;

// schon vor dem Rendern prüfen, damit der Automat beim Neuladen nicht kurz aufblitzt
if (hasPassedArcade()) {
    document.documentElement.classList.add('arcade-passed');
}


/**
 * Prüft, ob in diesem Tab schon ein Spiel im Arcade-Automaten gewählt wurde.
 * @returns {boolean} true, wenn der Automat übersprungen werden soll
 */
function hasPassedArcade() {
    return sessionStorage.getItem(ARCADE_SESSION_KEY) === 'true';
}


/**
 * Startet den Arcade-Automaten: Liste zeichnen, Steuerung und Skalierung aktivieren.
 */
function initArcade() {
    if (hasPassedArcade()) return;
    isArcadeStarting = false;
    document.getElementById('arcadeLoading').classList.remove('is-visible');
    renderArcadeList();
    fitArcadeStage();
    window.addEventListener('resize', fitArcadeStage);
    document.addEventListener('keydown', handleArcadeKey);
}


/**
 * Zeichnet die Spieleliste mit der aktuellen Auswahl.
 */
function renderArcadeList() {
    document.getElementById('arcadeGameList').innerHTML = ARCADE_GAMES
        .map((game, index) => arcadeGameTemplate(game, index, index === arcadeSelectedIndex))
        .join('');
}


/**
 * Wählt ein Spiel per Klick aus.
 * @param {number} index - Position des Spiels in ARCADE_GAMES
 */
function selectArcadeGame(index) {
    if (isArcadeStarting) return;
    arcadeSelectedIndex = index;
    renderArcadeList();
}


/**
 * Bewegt die Auswahl nach oben oder unten, am Ende geht es oben weiter.
 * @param {number} step - -1 für hoch, 1 für runter
 */
function moveArcadeSelection(step) {
    if (isArcadeStarting) return;
    let count = ARCADE_GAMES.length;
    arcadeSelectedIndex = ((arcadeSelectedIndex + step) % count + count) % count;
    renderArcadeList();
}


/**
 * Startet das ausgewählte Spiel: erst die Lade-Anzeige, dann das Spielmenü.
 * Platzhalter ("Coming soon") lassen sich nicht starten.
 */
function startArcadeGame() {
    let game = ARCADE_GAMES[arcadeSelectedIndex];
    if (isArcadeStarting || !game.playable) return;
    isArcadeStarting = true;
    document.getElementById('arcadeLoadingName').textContent = game.title;
    document.getElementById('arcadeLoading').classList.add('is-visible');
    setTimeout(closeArcade, ARCADE_LOADING_DURATION);
}


/**
 * Blendet den Automaten aus und merkt sich für diesen Tab, dass er übersprungen wird.
 */
function closeArcade() {
    sessionStorage.setItem(ARCADE_SESSION_KEY, 'true');
    document.documentElement.classList.add('arcade-passed');
    document.removeEventListener('keydown', handleArcadeKey);
    window.removeEventListener('resize', fitArcadeStage);
}


/**
 * Tastatur im Automaten: Pfeil hoch/runter wählt, Enter startet.
 * @param {KeyboardEvent} event - gedrückte Taste
 */
function handleArcadeKey(event) {
    let actions = {
        ArrowUp: () => pressArcadeButton('arcadeBtnUp', () => moveArcadeSelection(-1)),
        ArrowDown: () => pressArcadeButton('arcadeBtnDown', () => moveArcadeSelection(1)),
        Enter: () => pressArcadeButton('arcadeBtnStart', startArcadeGame)
    };
    if (!actions[event.key]) return;
    event.preventDefault();
    actions[event.key]();
}


/**
 * Lässt den Automaten-Knopf kurz gedrückt aussehen und führt die Aktion aus.
 * @param {string} buttonId - id des Knopfes
 * @param {Function} action - auszuführende Aktion
 */
function pressArcadeButton(buttonId, action) {
    let button = document.getElementById(buttonId);
    button.classList.add('is-pressed');
    setTimeout(() => button.classList.remove('is-pressed'), 120);
    action();
}


/**
 * Skaliert die feste Zeichenfläche (960x1080) passend ins Fenster.
 */
function fitArcadeStage() {
    let scale = Math.min(window.innerWidth / ARCADE_STAGE_WIDTH, window.innerHeight / ARCADE_STAGE_HEIGHT);
    document.getElementById('arcadeStage').style.transform = `scale(${scale})`;
}


/**
 * Verlässt das Spiel und zeigt wieder den Arcade-Automaten (Beenden-Button im Hauptmenü).
 */
function openArcade() {
    sessionStorage.removeItem(ARCADE_SESSION_KEY);
    document.documentElement.classList.remove('arcade-passed');
    initArcade();
}
