let canvas;
let world;
let keyboard = new Keyboard();
let intervalIds = [];
let isPaused = false;

function init(levelNumber = currentLevelNumber) {
    canvas = document.getElementById("canvas");
    currentLevelNumber = levelNumber;
    initLevel(levelNumber);
    world = new World(canvas, keyboard);
};

// während der Pause laufen die Intervalle weiter, führen aber nichts aus
function setStoppableInterval(fn, time) {
    let id = setInterval(() => {
        if (!isPaused) fn();
    }, time);
    intervalIds.push(id);
    return id;
}

function stopGame() {
    intervalIds.forEach(id => clearInterval(id));
    intervalIds = [];
    cancelAnimationFrame(world.animationFrameId);
}

function gameOver() {
    document.getElementById('gameOverScreen').classList.remove('d-none');
}

// beim ersten Abschluss eines Kapitelendes kommt zuerst der Kapitel-Dialog, der You-Win-Screen erst nach "Weiter"
function youWin(isFirstWin = false) {
    let chapterIndex = getCompletedChapterIndex(currentLevelNumber);
    if (isFirstWin && chapterIndex !== null) {
        showChapterDialog(chapterIndex);
    } else {
        showYouWinScreen();
    }
}

function showYouWinScreen() {
    document.getElementById('youWinScreen').classList.remove('d-none');
}

function showChapterDialog(chapterIndex) {
    let chapter = CHAPTERS[chapterIndex];
    document.getElementById('chapterDialogText').textContent =
        `${t('chapter')} ${chapterIndex + 1}: ${t(chapter.titleKey)} ${t('chapterCompleted')}`;
    document.getElementById('chapterDialog').classList.remove('d-none');
    showChapterBonus(chapterIndex);
}

// schreibt den Kapitel-Bonus einmalig gut und zählt ihn im Dialog von 0 hoch
function showChapterBonus(chapterIndex) {
    let chapterId = `chapter${chapterIndex + 1}`;
    let bonus = document.getElementById('chapterBonus');
    bonus.classList.add('d-none');
    if (hasChapterBonus(chapterId)) return;
    saveChapterBonus(chapterId, CHAPTER_BONUS_COINS);
    bonus.classList.remove('d-none');
    let count = document.getElementById('chapterBonusCount');
    count.textContent = '+0';
    setTimeout(() => countUpBonus(count, CHAPTER_BONUS_COINS), 600);   // startet, wenn der Bonus aufgeploppt ist
}

function countUpBonus(element, target) {
    let current = 0;
    element.textContent = '+0';
    let intervalId = setInterval(() => {
        current = Math.min(current + 2, target);
        element.textContent = `+${current}`;
        if (current == target) clearInterval(intervalId);
    }, 30);
}

function closeChapterDialog() {
    document.getElementById('chapterDialog').classList.add('d-none');
    showYouWinScreen();
}

function restartGame() {
    stopGame();
    document.getElementById('gameOverScreen').classList.add('d-none');
    document.getElementById('youWinScreen').classList.add('d-none');
    keyboard = new Keyboard();
    init();
}

// nach dem letzten Level geht es zurück ins Menü
function nextLevel() {
    if (hasLevel(currentLevelNumber + 1)) {
        currentLevelNumber++;
        restartGame();
    } else {
        backToMenu();
    }
}

function isScreenVisible(id) {
    return !document.getElementById(id).classList.contains('d-none');
}

// Pause nur, wenn gerade ein Level läuft (nicht im Menü, nicht auf Game Over / You Win)
function canTogglePause() {
    let isMenuOpen = isScreenVisible('menu');
    let isGameEnded = isScreenVisible('gameOverScreen') || isScreenVisible('youWinScreen') || isScreenVisible('chapterDialog');
    return world && !isMenuOpen && !isGameEnded;
}

function togglePause() {
    if (isPaused) {
        continueGame();
    } else {
        pauseGame();
    }
}

function pauseGame() {
    isPaused = true;
    releaseAllKeys();
    document.getElementById('pauseScreen').classList.remove('d-none');
}

function continueGame() {
    isPaused = false;
    document.getElementById('pauseScreen').classList.add('d-none');
}

// startet das aktuelle Level neu, ohne etwas zu speichern
function retryFromPause() {
    continueGame();
    restartGame();
}

function quitGame() {
    continueGame();
    stopGame();
    releaseAllKeys();
    document.getElementById('menu').classList.remove('d-none');
    showMenuScreen('mainMenu');
}

// vom Game-Over- oder You-Win-Screen zurück ins Hauptmenü
function backToMenu() {
    document.getElementById('gameOverScreen').classList.add('d-none');
    document.getElementById('youWinScreen').classList.add('d-none');
    quitGame();
}

// verhindert, dass eine beim Pausieren gedrückte Taste "hängen bleibt"
function releaseAllKeys() {
    Object.keys(keyboard).forEach(key => keyboard[key] = false);
}


const KEY_MAP = {
    ArrowRight: 'right',
    ArrowLeft: 'left',
    ArrowUp: 'up',
    ArrowDown: 'down',
    ' ': 'space',
    d: 'd',
    D: 'd'
};

let DEBUG_KEYS = false;
let DEBUG_HITBOXES = false;

function setKey(e, isPressed) {
    const action = KEY_MAP[e.key];
    if (!action) return;
    keyboard[action] = isPressed;
    if (DEBUG_KEYS && !e.repeat) console.log(e.type, action, keyboard);
}

const PAUSE_KEYS = ['Escape', 'Backspace'];

window.addEventListener('keydown', (e) => {
    if (PAUSE_KEYS.includes(e.key)) {
        e.preventDefault();
        if (!e.repeat && canTogglePause()) togglePause();
        return;
    }
    setKey(e, true);
});
window.addEventListener('keyup', (e) => setKey(e, false));