let canvas;
let world;
let keyboard = new Keyboard();
let intervalIds = [];

function init() {
    canvas = document.getElementById("canvas");
    initLevel();
    world = new World(canvas, keyboard);
};

function setStoppableInterval(fn, time) {
    let id = setInterval(fn, time);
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

function youWin() {
    document.getElementById('youWinScreen').classList.remove('d-none');
}

function restartGame() {
    stopGame();
    document.getElementById('gameOverScreen').classList.add('d-none');
    document.getElementById('youWinScreen').classList.add('d-none');
    keyboard = new Keyboard();
    init();
}

function nextLevel() {
    restartGame(); // vorerst gibt es nur ein Level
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

window.addEventListener('keydown', (e) => setKey(e, true));
window.addEventListener('keyup', (e) => setKey(e, false));