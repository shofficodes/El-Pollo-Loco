const CHICK_MIN_SPEED = 1.38;         // Küken sind deutlich schneller als Hühner (0.15 - 0.65)
const CHICK_SPEED_RANGE = 0.69;       // ergibt 1.38 - 2.07
const CHICK_SQUASH_DURATION = 600;    // so lange bleibt das plattgedrückte Küken liegen (ms)

class Chick extends MovableObjects {
    walkImages = [
        'assets/imgs/enemies/chick/walk/1.png',
        'assets/imgs/enemies/chick/walk/2.png',
        'assets/imgs/enemies/chick/walk/3.png',
        'assets/imgs/enemies/chick/walk/4.png',
        'assets/imgs/enemies/chick/walk/5.png',
        'assets/imgs/enemies/chick/walk/6.png'
    ];
    deadImage = 'assets/imgs/enemies/chick/dead/1.png';
    explodeImages = [
        'assets/imgs/enemies/chick/explode/1.png',
        'assets/imgs/enemies/chick/explode/2.png',
        'assets/imgs/enemies/chick/explode/3.png',
        'assets/imgs/enemies/chick/explode/4.png',
        'assets/imgs/enemies/chick/explode/5.png',
        'assets/imgs/enemies/chick/explode/6.png'
    ];

    hp = 1;
    isSquashed = false;      // durch Draufspringen besiegt
    isExploding = false;     // durch Chili besiegt

    // das Küken füllt nur die untere Hälfte des 128er-Bildes
    offset = {
        top: 56,
        left: 26,
        right: 26,
        bottom: 0
    };

    /**
     * @param {number} x - Startposition
     * @param {number} speedFactor - Tempo-Faktor des Levels (1 = Grundtempo)
     */
    constructor(x, speedFactor = 1) {
        super().loadImage('assets/imgs/enemies/chick/walk/1.png');
        this.positionX = x;
        this.loadImages(this.walkImages);
        this.loadImages([this.deadImage]);
        this.loadImages(this.explodeImages);
        this.speed = (CHICK_MIN_SPEED + Math.random() * CHICK_SPEED_RANGE) * speedFactor;
        this.applyGravity();
        this.animate();
    }

    animate() {
        setStoppableInterval(() => {
            if (!this.isDefeated()) this.moveLeft();
        }, 1000 / 60);
        setStoppableInterval(() => {
            if (this.isExploding) this.playOnce(this.explodeImages, () => this.hp = 0);
            else if (!this.isSquashed) this.playAnimation(this.walkImages);
        }, 1000 / 15);
    }

    /**
     * Prüft, ob der Character gerade von oben auf das Küken fällt.
     * @param {Character} character - der Spieler
     * @returns {boolean} true, wenn das Küken zerdrückt wird
     */
    canBeStompedBy(character) {
        return !this.isDefeated() && character.isFallingOn(this);
    }

    // besiegte Küken verletzen nicht mehr
    isHarmless() {
        return this.isDefeated();
    }

    isDefeated() {
        return this.isSquashed || this.isExploding;
    }

    // Chili-Treffer: Küken explodiert
    hit() {
        if (this.isDefeated()) return;
        this.isExploding = true;
        this.onceFrame = 0;
    }

    /**
     * Zerdrückt das Küken: bleibt kurz platt liegen und wird dann entfernt.
     */
    stomp() {
        this.isSquashed = true;
        this.img = this.imageCache[this.deadImage];
        setTimeout(() => this.hp = 0, CHICK_SQUASH_DURATION);
    }

    /**
     * Verteilt Küken zufällig zwischen minX und maxX.
     * @param {number} amount - Anzahl der Küken
     * @param {number} minX - linker Rand
     * @param {number} maxX - rechter Rand
     * @returns {Chick[]} die neuen Küken
     */
    static spawnRandom(amount, minX, maxX, speedFactor = 1) {
        let chicks = [];
        for (let i = 0; i < amount; i++) {
            chicks.push(new Chick(minX + Math.random() * (maxX - minX), speedFactor));
        }
        return chicks;
    }
}
