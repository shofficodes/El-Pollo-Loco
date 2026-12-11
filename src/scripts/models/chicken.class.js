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
    deadImages = [
        'assets/imgs/enemies/chicken/chicken_dead/1.png',
        'assets/imgs/enemies/chicken/chicken_dead/2.png',
        'assets/imgs/enemies/chicken/chicken_dead/3.png',
        'assets/imgs/enemies/chicken/chicken_dead/4.png'
    ];

    hp = 1;
    stompCount = 0;          // 1. Sprung: Schaden, 2. Sprung: besiegt
    isTakingHit = false;     // Hurt-Animation läuft
    isDying = false;         // Death-Animation läuft
    onceFrame = 0;           // aktueller Frame einer einmal abgespielten Animation
    isRemoveScheduled = false;

    offset = {
        top: 16,
        left: 6,
        right: 6,
        bottom: 0
    };

    constructor(x) {
        super().loadImage('assets/imgs/enemies/chicken/chicken_normal/1.png');

        this.positionX = x;

        this.loadImages(this.chickenImages);
        this.loadImages(this.hurtImages);
        this.loadImages(this.deadImages);
        this.speed = 0.15 + Math.random() * 0.5;
        this.applyGravity();
        this.animate();
    }

    animate() {
        setStoppableInterval(() => {
            if (!this.isTakingHit && !this.isDying) this.moveLeft();
        }, 1000 / 60);
        setStoppableInterval(() => this.updateAnimation(), 1000 / 9);
    }

    updateAnimation() {
        if (this.isDying) {
            this.playOnce(this.deadImages, () => this.scheduleRemove());
        } else if (this.isTakingHit) {
            this.playOnce(this.hurtImages, () => this.isTakingHit = false);
        } else {
            this.playAnimation(this.chickenImages);
        }
    }

    /**
     * Spielt eine Animation genau einmal ab und ruft danach onFinished auf.
     * @param {string[]} images - Bilder der Animation
     * @param {Function} onFinished - wird nach dem letzten Bild aufgerufen
     */
    playOnce(images, onFinished) {
        if (this.onceFrame < images.length) {
            this.img = this.imageCache[images[this.onceFrame]];
            this.onceFrame++;
        } else {
            onFinished();
        }
    }

    // auch während der Hurt-Animation: so kann der Character nach dem Abprallen direkt ein 2. Mal landen
    canBeStompedBy(character) {
        return !this.isDying && character.isFallingOn(this);
    }

    // während Hurt- und Death-Animation verletzt das Huhn nicht
    isHarmless() {
        return this.isTakingHit || this.isDying;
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

    // Chili-Treffer: Huhn wird sofort besiegt, aber mit Death-Animation
    hit() {
        this.die();
    }

    die() {
        if (this.isDying) return;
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

    static spawnRandom(amount, minX, maxX) {
        let chickenWidth = 100;
        let characterWidth = 100;
        let pairDistance = chickenWidth;
        let groupDistance = chickenWidth + characterWidth;
        let groupSizes = Chicken.randomGroupSizes(amount);
        let neededSpace = (amount - groupSizes.length) * pairDistance + (groupSizes.length - 1) * groupDistance;
        let freeSpace = (maxX - minX) - neededSpace;
        let offsets = groupSizes.map(() => Math.random() * freeSpace).sort((a, b) => a - b);

        let chickens = [];
        let x = minX;
        let lastOffset = 0;
        groupSizes.forEach((size, i) => {
            x += offsets[i] - lastOffset;
            lastOffset = offsets[i];
            for (let j = 0; j < size; j++) {
                chickens.push(new Chicken(x));
                x += j < size - 1 ? pairDistance : groupDistance;
            }
        });
        return chickens;
    }

    static randomGroupSizes(amount) {
        let sizes = [];
        let left = amount;
        while (left > 0) {
            let size = left >= 2 && Math.random() < 0.5 ? 2 : 1;
            sizes.push(size);
            left -= size;
        }
        return sizes;
    }

}
