// Plattform: zweite Ebene über dem Boden. Wird aus Kacheln zusammengesetzt: links + n x mitte + rechts.
// positionY ist die begehbare Oberkante (oberste Pixelzeile der Kacheln).
const PLATFORM_TILE_SIZE = 64;                          // eine Kachel ist 64 x 64 px (16 x 16 logische Pixel)
const PLATFORM_STYLES = ['desert', 'hills', 'moon'];    // Optik pro Kapitel (Index = Kapitel ab 0)
const PLATFORM_MIN_TILES = 3;                           // kürzeste Plattform: links + 1 x mitte + rechts
const PLATFORM_MAX_TILES = 5;
const PLATFORM_MIN_Y = 264;                             // Oberkante 163 - 183 px über dem Boden (Füße bei y 447),
const PLATFORM_MAX_Y = 284;                             // Pepe springt max. 195 px hoch: höher ist nicht mehr erreichbar
const PLATFORM_LINK_GAP_MIN = 140;                      // Lücke, über die Pepe von Plattform zu Plattform springen kann
const PLATFORM_LINK_GAP_MAX = 200;
const PLATFORM_MAX_LINKS = 2;                           // höchstens so oft pro Level direkt von Plattform zu Plattform
const PLATFORM_SPLIT_GAPS = [450, 450, 600];            // alle anderen Lücken sind zu breit zum Rüberspringen (pro Kapitel; Mond: weitere Sprünge)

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
     * Verteilt Plattformen über den Bereich. Höchstens PLATFORM_MAX_LINKS Lücken sind schmal genug zum
     * Rüberspringen, alle anderen mindestens splitGap breit. Reicht der Platz nicht, werden
     * Plattformen schmaler und notfalls weniger.
     * @param {number} amount - gewünschte Anzahl Plattformen
     * @param {number} minX - frühester Start
     * @param {number} maxX - späteste rechte Kante
     * @param {string} style - Optik des Kapitels
     * @param {number} splitGap - Mindestbreite der Lücken, über die man nicht springen kann
     * @returns {Platform[]}
     */
    static spawnRandom(amount, minX, maxX, style, splitGap = PLATFORM_SPLIT_GAPS[0]) {
        let range = maxX - minX;
        let tiles = Array.from({ length: amount }, () => Platform.randomInt(PLATFORM_MIN_TILES, PLATFORM_MAX_TILES));
        while (tiles.length > 0 && Platform.neededSpace(tiles, splitGap) > range) {
            Platform.shrink(tiles);
        }
        let gaps = Platform.createGaps(tiles.length - 1, splitGap);
        let slack = Platform.distribute(range - Platform.sum(tiles) * PLATFORM_TILE_SIZE - Platform.sum(gaps), gaps);
        let platforms = [];
        let x = minX + slack;
        tiles.forEach((tileCount, i) => {
            let y = Platform.randomInt(PLATFORM_MIN_Y / 4, PLATFORM_MAX_Y / 4) * 4;   // im 4-px-Raster
            platforms.push(new Platform(Math.round(x), y, tileCount, style));
            x += tileCount * PLATFORM_TILE_SIZE + (gaps[i] || 0);
        });
        return platforms;
    }

    /**
     * @param {number[]} tiles - Breiten in Kacheln
     * @param {number} splitGap - Breite der Trennungen
     * @returns {number} Platz in px bei kleinstmöglichen Lücken
     */
    static neededSpace(tiles, splitGap) {
        let gapCount = Math.max(tiles.length - 1, 0);
        let links = Math.min(PLATFORM_MAX_LINKS, gapCount);
        return Platform.sum(tiles) * PLATFORM_TILE_SIZE + links * PLATFORM_LINK_GAP_MIN + (gapCount - links) * splitGap;
    }

    // breiteste Plattform eine Kachel schmaler, sind alle schon minimal: eine Plattform weniger
    static shrink(tiles) {
        let widest = tiles.indexOf(Math.max(...tiles));
        if (tiles[widest] > PLATFORM_MIN_TILES) {
            tiles[widest]--;
        } else {
            tiles.pop();
        }
    }

    /**
     * Mindestlücken: zufällig gewählte schmale Verbindungen, sonst breite Trennungen.
     * @param {number} count - Anzahl Lücken
     * @param {number} splitGap - Breite der Trennungen
     * @returns {number[]} Lücken in px
     */
    static createGaps(count, splitGap) {
        let gaps = Array(count).fill(splitGap);
        let indices = [...gaps.keys()].sort(() => Math.random() - 0.5).slice(0, PLATFORM_MAX_LINKS);
        indices.forEach(i => gaps[i] = PLATFORM_LINK_GAP_MIN);
        return gaps;
    }

    /**
     * Verteilt den freien Platz zufällig: Verbindungen höchstens bis PLATFORM_LINK_GAP_MAX, der Rest geht
     * an die breiten Lücken und an den Rand vor der ersten Plattform.
     * @param {number} free - freier Platz in px
     * @param {number[]} gaps - Lücken, werden verändert
     * @returns {number} Abstand vor der ersten Plattform
     */
    static distribute(free, gaps) {
        gaps.forEach((gap, i) => {
            if (gap !== PLATFORM_LINK_GAP_MIN) return;
            let extra = Math.min(free, Math.random() * (PLATFORM_LINK_GAP_MAX - PLATFORM_LINK_GAP_MIN));
            gaps[i] += extra;
            free -= extra;
        });
        let splits = gaps.map((gap, i) => gap > PLATFORM_LINK_GAP_MAX ? i : -1).filter(i => i >= 0);
        let weights = [Math.random(), Math.random(), ...splits.map(() => Math.random())];   // Rand vorne, Rand hinten, Trennungen
        let total = Platform.sum(weights) || 1;
        splits.forEach((gapIndex, i) => gaps[gapIndex] += free * weights[i + 2] / total);
        return free * weights[0] / total;
    }

    static sum(values) {
        return values.reduce((a, b) => a + b, 0);
    }

    static randomInt(min, max) {
        return min + Math.floor(Math.random() * (max - min + 1));
    }
}
