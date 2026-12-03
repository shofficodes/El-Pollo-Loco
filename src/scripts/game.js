let canvas;
let world;
let keyboard = new Keyboard();

function init() {
    canvas = document.getElementById("canvas");
    world = new World(canvas, keyboard);

};


const KEY_MAP = {
    ArrowRight: 'right',
    ArrowLeft: 'left',
    ArrowUp: 'up',
    ArrowDown: 'down',
    ' ': 'space'
};

let DEBUG_KEYS = false;

function setKey(e, isPressed) {
    const action = KEY_MAP[e.key];
    if (!action) return;
    keyboard[action] = isPressed;
    if (DEBUG_KEYS && !e.repeat) console.log(e.type, action, keyboard);
}

window.addEventListener('keydown', (e) => setKey(e, true));
window.addEventListener('keyup', (e) => setKey(e, false));