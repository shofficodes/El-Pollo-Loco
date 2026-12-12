const CHICKEN_PLATFORM_SINK = 3;
const CHICKEN_SPAWN_GAP = 160;          // Mindestabstand (linke Kante zu linker Kante) zwischen Boden-Hühnern beim Spawn
const CHICKEN_FOLLOW_GAP = 20;          // so viel Luft lässt ein Huhn zum Vordermann, sonst wartet es kurz        // wie am Boden: Füße stehen 3 px unter der Oberkante (Bodenlinie 447, Huhn endet bei 450)

class Chicken extends MovableObjects {
    chickenImages = [
        'assets/imgs/enemies/chicken/chicken_normal/1.png',
        'assets/imgs/enemies/chicken/chicken_normal/2.png',
        'assets/imgs/enemies/chicken/chicken_normal/3.png',
        'assets/imgs/enemies/chicken/chicken_normal/4.png',
        'assets/imgs/enemies/chicken/chicken_normal/5.png',
        'assets/imgs/enemies/chicken/chicken_normal/6.png'
    ];
    hurtImages = [
        'assets/imgs/enemies/chicken/chicken_hurt/1.png',
        'assets/imgs/enemies/chicken/chicken_hurt/2.png',
        'assets/imgs/enemies/chicken/chicken_hurt/3.png'
    ];
    explodeImages = [
        'assets/imgs/enemies/chicken/chicken_explode/1.png',
        'assets/imgs/enemies/chicken/chicken_explode/2.png',
        'assets/imgs/enemies/chicken/chicken_explode/3.png',
        'assets/imgs/enemies/chicken/chicken_explode/4.png',
        'assets/imgs/enemies/chicken/chicken_explode/5.png',
        'assets/imgs/enemies/chicken/chicken_explode/6.png'
    ];
    deadImages = [
        'assets/imgs/enemies/chicken/chicken_dead/1.png',
        'assets/imgs/enemies/chicken/chicken_dead/2.png',
        'assets/imgs/enemies/chicken/chicken_dead/3.png',
        'assets/imgs/enemies/chicken/chicken_dead/4.png'
    ];

    hp = 1;
    stompCount = 0;          // 1. Sprung: Schaden, 2. Sprung: besiegt
    isTakingHit = false;     // Hurt-Animation läuft
    isDying = false;         // Death-Animation läuft (nach 2. Sprung)
    isExploding = false;     // Explosions-Animation läuft (nach Chili-Treffer)
    isRemoveScheduled = false;
    platform = null;         // Plattform, auf der das Huhn patrouilliert (null = läuft am Boden nach links)
    isQueued = false;        // Vordermann ist zu nah: Huhn bleibt kurz stehen (wird von World über Chicken.updateQueue gesetzt)

    offset = {
        top: 16,
        left: 6,
        right: 6,
        bottom: 0
    };

    /**
     * @param {number} x - Startposition
     * @param {number} speedFactor - Tempo-Faktor des Levels (1 = Grundtempo)
     */
    constructor(x, speedFactor = 1) {
        super().loadImage('assets/imgs/enemies/chicken/chicken_normal/1.png');

        this.positionX = x;

        this.loadImages(this.chickenImages);
        this.loadImages(this.hurtImages);
        this.loadImages(this.deadImages);
        this.loadImages(this.explodeImages);
        this.speed = (0.15 + Math.random() * 0.5) * speedFactor;
        this.applyGravity();
        this.animate();
    }

    animate() {
        setStoppableInterval(() => {
            if (this.isTakingHit || this.isDefeated()) return;
            if (this.platform) {
                this.patrol();
            } else if (!this.isQueued) {
                this.moveLeft();
            }
        }, 1000 / 60);
        setStoppableInterval(() => this.updateAnimation(), 1000 / 9);
    }

    /**
     * Boden-Hühner laufen nicht ineinander: ist der Vordermann (weiter links) zu nah, wartet das Huhn,
     * bis wieder CHICKEN_FOLLOW_GAP Luft ist. Schnelle Hühner laufen so hinter langsamen her.
     * @param {MovableObjects[]} enemies - alle Gegner des Levels
     */
    static updateQueue(enemies) {
        let walkers = enemies
            .filter(enemy => enemy instanceof Chicken && !enemy.platform && !enemy.isDefeated())
            .sort((a, b) => a.positionX - b.positionX);
        walkers.forEach((chicken, i) => {
            let front = walkers[i - 1];
            chicken.isQueued = !!front && chicken.getHitboxLeft() - front.getHitboxRight() < CHICKEN_FOLLOW_GAP;
        });
    }

    getHitboxLeft() {
        return this.positionX + this.offset.left;
    }

    getHitboxRight() {
        return this.positionX + this.width - this.offset.right;
    }

    /**
     * Setzt das Huhn auf eine Plattform: dort läuft es hin und her und dreht an der Kante um.
     * @param {Platform} platform
     * @param {number} x - Startposition auf der Plattform
     */
    placeOnPlatform(platform, x) {
        this.platform = platform;
        this.positionX = x;
        this.positionY = platform.positionY - this.height + CHICKEN_PLATFORM_SINK;
        this.speedY = 0;
    }

    // auf einer Plattform wirkt keine Schwerkraft
    isAboveGround() {
        return this.platform ? false : super.isAboveGround();
    }

    // otherDirection = true: läuft nach rechts (Bild gespiegelt)
    patrol() {
        let left = this.positionX + this.offset.left;
        let right = this.positionX + this.width - this.offset.right;
        if (left <= this.platform.positionX) this.otherDirection = true;
        if (right >= this.platform.positionX + this.platform.width) this.otherDirection = false;
        if (this.otherDirection) {
            this.moveRight();
        } else {
            this.moveLeft();
        }
    }

    updateAnimation() {
        if (this.isExploding) {
            this.playOnce(this.explodeImages, () => this.hp = 0);
        } else if (this.isDying) {
            this.playOnce(this.deadImages, () => this.scheduleRemove());
        } else if (this.isTakingHit) {
            this.playOnce(this.hurtImages, () => this.isTakingHit = false);
        } else {
            this.playAnimation(this.chickenImages);
        }
    }

    // auch während der Hurt-Animation: so kann der Character nach dem Abprallen direkt ein 2. Mal landen
    canBeStompedBy(character) {
        return !this.isDefeated() && character.isFallingOn(this);
    }

    // während Hurt-, Death- und Explosions-Animation verletzt das Huhn nicht
    isHarmless() {
        return this.isTakingHit || this.isDefeated();
    }

    isDefeated() {
        return this.isDying || this.isExploding;
    }

    // Character springt auf das Huhn: 1. Mal Schaden, 2. Mal besiegt
    stomp() {
        this.stompCount++;
        if (this.stompCount >= 2) {
            this.die();
        } else {
            this.isTakingHit = true;
            this.onceFrame = 0;
        }
    }

    // Chili-Treffer: Huhn explodiert
    hit() {
        if (this.isDefeated()) return;
        this.isExploding = true;
        this.isTakingHit = false;
        this.onceFrame = 0;
    }

    die() {
        if (this.isDefeated()) return;
        this.isDying = true;
        this.isTakingHit = false;
        this.onceFrame = 0;
    }

    // letzter Death-Frame bleibt kurz liegen, danach wird das Huhn entfernt
    scheduleRemove() {
        if (this.isRemoveScheduled) return;
        this.isRemoveScheduled = true;
        setTimeout(() => this.hp = 0, 500);
    }

    /**
     * Verteilt Boden-Hühner zufällig, aber mit Mindestabstand CHICKEN_SPAWN_GAP (reicht der Platz nicht, entsprechend enger).
     * @param {number} amount - Anzahl
     * @param {number} minX - frühester Spawn
     * @param {number} maxX - spätester Spawn
     * @param {number} speedFactor - Tempo-Faktor des Levels
     * @returns {Chicken[]}
     */
    static spawnRandom(amount, minX, maxX, speedFactor = 1) {
        if (amount <= 0) return [];
        let gap = Math.min(CHICKEN_SPAWN_GAP, (maxX - minX) / amount);
        let freeSpace = (maxX - minX) - (amount - 1) * gap;
        let offsets = Array.from({ length: amount }, () => Math.random() * freeSpace).sort((a, b) => a - b);
        return offsets.map((offset, i) => new Chicken(minX + offset + i * gap, speedFactor));
    }

    /**
     * Je ein Huhn auf zufällig gewählten Plattformen, an zufälliger Stelle.
     * @param {Platform[]} platforms
     * @param {number} amount - höchstens so viele (eins pro Plattform)
     * @param {number} speedFactor - Tempo-Faktor des Levels
     * @returns {Chicken[]} Instanzen der aufrufenden Klasse (z. B. HunterChicken.spawnOnPlatforms)
     */
    static spawnOnPlatforms(platforms, amount, speedFactor = 1) {
        let chosen = [...platforms].sort(() => Math.random() - 0.5).slice(0, amount);
        return chosen.map(platform => {
            let chicken = new this(0, speedFactor);
            let x = platform.positionX + Math.random() * Math.max(platform.width - chicken.width, 0);
            chicken.placeOnPlatform(platform, x);
            chicken.otherDirection = Math.random() < 0.5;
            return chicken;
        });
    }

}
