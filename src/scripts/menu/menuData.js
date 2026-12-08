// --- Menü-Inhalte (zum Optimieren) ---
const CHAPTERS = [
    { titleKey: 'chapter1', levels: 4 },
    { titleKey: 'chapter2', levels: 4 },
    { titleKey: 'chapter3', levels: 4 }
];

// filter färbt den Standard-Character als Platzhalter um, bis es eigene Sprites gibt
const SHOP_CHARACTERS = [
    { name: 'Pepe', price: 0, img: 'assets/imgs/character/walk/walk_1.png', filter: 'none', owned: true },
    { name: 'Rosa', price: 25, img: 'assets/imgs/character/walk/walk_1.png', filter: 'hue-rotate(120deg)', owned: false },
    { name: 'El Bandido', price: 50, img: 'assets/imgs/character/walk/walk_1.png', filter: 'grayscale(1) brightness(0.8)', owned: false },
    { name: 'Abuelo', price: 100, img: 'assets/imgs/character/walk/walk_1.png', filter: 'sepia(1) saturate(2)', owned: false }
];

const SHOP_WEAPONS = [
    { name: 'Chili', price: 0, img: 'assets/imgs/throwable/rotation/rotation_1.png', filter: 'none', owned: true },
    { name: 'Jalapeño', price: 30, img: 'assets/imgs/throwable/rotation/rotation_1.png', filter: 'hue-rotate(100deg)', owned: false },
    { name: 'Kaktus', price: 60, img: 'assets/imgs/backgrounds/objects/cactus_small.png', filter: 'none', owned: false }
];
