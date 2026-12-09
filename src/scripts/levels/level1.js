let level1;

// --- Level-1-Einstellungen (zum Optimieren) ---
const BACKGROUND_WIDTH = 719;                                   // Breite eines Hintergrund-Abschnitts
const LEVEL1_SEGMENTS = 6;                                      // Levellänge in Hintergrund-Abschnitten
const LEVEL1_END_X = BACKGROUND_WIDTH * LEVEL1_SEGMENTS;        // so weit kann der Character laufen
const LEVEL1_CHICKENS = 3 * LEVEL1_SEGMENTS;                    // 3 Chickens pro Abschnitt
const LEVEL1_CHILIS = Math.ceil(LEVEL1_CHICKENS * 4 / 3);       // Boden-Chilis: 4 Munition pro 3 Chickens
const LEVEL1_CLOUDS_PER_SCREEN = 4;                             // höchstens 4 Wolken pro Bildschirm
const LEVEL1_ID = 'level1';                                     // Schlüssel für gespeicherte Coins
const LEVEL1_COINS = 10;                                        // Coins im ganzen Level

const BACKGROUND_LAYERS = [
    'assets/imgs/backgrounds/level1/layers/1_sky.png',
    'assets/imgs/backgrounds/level1/layers/2_mountains_far.png',
    'assets/imgs/backgrounds/level1/layers/3_mesas_mid.png',
    'assets/imgs/backgrounds/level1/layers/4_dunes_near.png',
    'assets/imgs/backgrounds/level1/layers/5_ground.png'
];

const CLOUD_IMAGES = [
    'assets/imgs/backgrounds/level1/clouds/cloud_1.png',
    'assets/imgs/backgrounds/level1/clouds/cloud_2.png',
    'assets/imgs/backgrounds/level1/clouds/cloud_3.png'
];

function initLevel() {
    let missingCoins = LEVEL1_COINS - loadSavedCoins(LEVEL1_ID);   // bereits gesicherte Coins werden nicht neu gespawnt
    level1 = new Level(
        [
            ...Chicken.spawnRandom(LEVEL1_CHICKENS, 200, LEVEL1_END_X - 19),
            new Endboss(LEVEL1_END_X + 1)
        ],
        Clouds.spawnRandom(CLOUD_IMAGES, 0, LEVEL1_END_X - 19, LEVEL1_CLOUDS_PER_SCREEN),
        createBackgroundObjects(-1, LEVEL1_SEGMENTS),
        ThrowableObject.spawnRandom(LEVEL1_CHILIS, 200, LEVEL1_END_X - 19),
        LEVEL1_END_X,
        Coin.spawnRandom(missingCoins, 200, LEVEL1_END_X - 19),
        LEVEL1_COINS,
        LEVEL1_ID
    );
}

// legt alle 5 Ebenen für jeden Abschnitt von firstSegment bis lastSegment nebeneinander
function createBackgroundObjects(firstSegment, lastSegment) {
    let backgroundObjects = [];
    for (let i = firstSegment; i <= lastSegment; i++) {
        BACKGROUND_LAYERS.forEach(path => {
            backgroundObjects.push(new BackgroundObject(path, BACKGROUND_WIDTH * i, 0));
        });
    }
    return backgroundObjects;
}

