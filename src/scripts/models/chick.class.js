const CHICK_MIN_SPEED = 1.38;         // Küken sind deutlich schneller als Hühner (0.15 - 0.65)
const CHICK_SPEED_RANGE = 0.69;       // ergibt 1.38 - 2.07
const CHICK_SQUASH_DURATION = 600;    // so lange bleibt das plattgedrückte Küken liegen (ms)
const CHICK_STOMP_BOUNCE = 15;        // Rückstoß nach oben, wenn der Character auf ein Küken springt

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

    hp = 1;
    isSquashed = false;

    // das Küken füllt nur die untere Hälfte des 128er-Bildes
    offset = {
        top: 56,
        left: 26,
        right: 26,
        bottom: 0
    };

    constructor(x) {
        super().loadImage('assets/imgs/enemies/chick/walk/1.png');
        this.positionX = x;
        this.loadImages(this.walkImages);
        this.loadImages([this.deadImage]);
        this.speed = CHICK_MIN_SPEED + Math.random() * CHICK_SPEED_RANGE;
        this.applyGravity();
        this.animate();
    }

    animate() {
        setStoppableInterval(() => {
            if (!this.isSquashed) this.moveLeft();
        }, 1000 / 60);
        setStoppableInterval(() => {
            if (!this.isSquashed) this.playAnimation(this.walkImages);
        }, 1000 / 15);
    }

    /**
     * Prüft, ob der Character gerade von oben auf das Küken fällt.
     * @param {Character} character - der Spieler
     * @returns {boolean} true, wenn das Küken zerdrückt wird
     */
    canBeStompedBy(character) {
        let isFalling = character.speedY < 0 && character.isAboveGround();
        return !this.isSquashed && isFalling && character.isColliding(this);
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
    static spawnRandom(amount, minX, maxX) {
        let chicks = [];
        for (let i = 0; i < amount; i++) {
            chicks.push(new Chick(minX + Math.random() * (maxX - minX)));
        }
        return chicks;
    }
}
