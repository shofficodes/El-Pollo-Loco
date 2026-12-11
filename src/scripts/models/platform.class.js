// Plattform: zweite Ebene über dem Boden. Wird aus Kacheln zusammengesetzt: links + n x mitte + rechts.
// positionY ist die begehbare Oberkante (oberste Pixelzeile der Kacheln).
const PLATFORM_TILE_SIZE = 64;                          // eine Kachel ist 64 x 64 px (16 x 16 logische Pixel)
const PLATFORM_STYLES = ['desert', 'hills', 'moon'];    // Optik pro Kapitel (Index = Kapitel ab 0)
const PLATFORM_MIN_TILES = 3;                           // kürzeste Plattform: links + 1 x mitte + rechts
const PLATFORM_MAX_TILES = 5;
const PLATFORM_MIN_Y = 264;                             // Oberkante 163 - 183 px über dem Boden (Füße bei y 447),
const PLATFORM_MAX_Y = 284;                             // Pepe springt max. 195 px hoch: höher ist nicht mehr erreichbar
const PLATFORM_MIN_GAP = 250;                           // freier Boden zwischen zwei Plattformen

class Platform extends DrawableObject {
    tiles = [];

    /**
     * @param {number} x - linke Kante
     * @param {number} y - begehbare Oberkante
     * @param {number} tileCount - Breite in Kacheln (mindestens 2: links + rechts)
     * @param {string} style - Ordner unter assets/imgs/platforms (desert, hills, moon)
     */
    constructor(x, y, tileCount, style) {
        super();
        this.positionX = x;
        this.positionY = y;
        this.width = Math.max(tileCount, 2) * PLATFORM_TILE_SIZE;
        this.height = PLATFORM_TILE_SIZE;
        this.tiles = this.createTiles(Math.max(tileCount, 2), style);
    }

    createTiles(tileCount, style) {
        let folder = `assets/imgs/platforms/${style}`;
        let left = this.createImage(`${folder}/left.png`);
        let middle = this.createImage(`${folder}/middle.png`);
        let right = this.createImage(`${folder}/right.png`);
        let tiles = [left];
        for (let i = 0; i < tileCount - 2; i++) tiles.push(middle);
        tiles.push(right);
        return tiles;
    }

    createImage(path) {
        let img = new Image();
        img.src = path;
        return img;
    }

    draw(ctx) {
        this.tiles.forEach((tile, i) => {
            ctx.drawImage(tile, this.positionX + i * PLATFORM_TILE_SIZE, this.positionY, PLATFORM_TILE_SIZE, PLATFORM_TILE_SIZE);
        });
    }

    /**
     * Verteilt Plattformen gleichmäßig über den Bereich: jede bekommt einen eigenen Abschnitt
     * und darin eine zufällige Position, Breite und Höhe.
     * @param {number} amount - Anzahl Plattformen
     * @param {number} minX - frühester Start
     * @param {number} maxX - späteste rechte Kante
     * @param {string} style - Optik des Kapitels
     * @returns {Platform[]}
     */
    static spawnRandom(amount, minX, maxX, style) {
        let platforms = [];
        let slotWidth = (maxX - minX) / Math.max(amount, 1);
        for (let i = 0; i < amount; i++) {
            let tileCount = Platform.randomInt(PLATFORM_MIN_TILES, PLATFORM_MAX_TILES);
            let width = tileCount * PLATFORM_TILE_SIZE;
            let freeSpace = Math.max(slotWidth - width - PLATFORM_MIN_GAP, 0);
            let x = minX + i * slotWidth + Math.random() * freeSpace;
            let y = Platform.randomInt(PLATFORM_MIN_Y / 4, PLATFORM_MAX_Y / 4) * 4;   // im 4-px-Raster
            platforms.push(new Platform(Math.round(x), y, tileCount, style));
        }
        return platforms;
    }

    static randomInt(min, max) {
        return min + Math.floor(Math.random() * (max - min + 1));
    }
}
