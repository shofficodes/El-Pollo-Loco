const ENDBOSS_HP = 5;                // so viele Chili-Treffer braucht der Endboss
const ENDBOSS_FRAME_PADDING = 47;    // leerer Rand links im Frame (Platz für Ausfallschritte), wird beim Platzieren ausgeglichen
const ENDBOSS_SIGHT_DISTANCE = 420;  // so nah muss der Character kommen, damit der Endboss ihn bemerkt (Abstand Character bis Schnabel)

class Endboss extends MovableObjects {
    height = 250;
    width = 312;          // Frames sind 320x256 px, gleiches Seitenverhältnis wie 250x250 bei 256x256

    positionY = 200;
    hp = ENDBOSS_HP;
    state = 'idle';       // idle | alert | walk | attack | throw | jump | hurt | dead
    world;                // wird von der World gesetzt, damit der Endboss den Character sieht

    offset = {
        top: 0,
        left: 55,         // 8 px wie bisher + 47 px leerer Rand links im Frame
        right: 16,        // leerer Rand rechts im Frame
        bottom: 0
    };

    walkImages = [
        'assets/imgs/enemies/endboss/walk/1.png',
        'assets/imgs/enemies/endboss/walk/2.png',
        'assets/imgs/enemies/endboss/walk/3.png',
        'assets/imgs/enemies/endboss/walk/4.png',
        'assets/imgs/enemies/endboss/walk/5.png',
        'assets/imgs/enemies/endboss/walk/6.png'
    ];

    // wütender Blick: einmal komplett, danach Rotwerden und Dampf (Frames 2-4) noch einmal
    alertImages = [
        'assets/imgs/enemies/endboss/alert/1.png',
        'assets/imgs/enemies/endboss/alert/2.png',
        'assets/imgs/enemies/endboss/alert/3.png',
        'assets/imgs/enemies/endboss/alert/4.png',
        'assets/imgs/enemies/endboss/alert/2.png',
        'assets/imgs/enemies/endboss/alert/3.png',
        'assets/imgs/enemies/endboss/alert/4.png'
    ];

    constructor(x) {
        super().loadImage(this.walkImages[0]);
        this.positionX = x - ENDBOSS_FRAME_PADDING;
        this.loadImages(this.walkImages);
        this.loadImages(this.alertImages);
        this.animate();
    }

    animate() {
        setStoppableInterval(() => this.updateBehavior(), 1000 / 60);
        setStoppableInterval(() => this.updateAnimation(), 1000 / 9);
    }

    /**
     * Entscheidet, was der Endboss als Nächstes tut.
     */
    updateBehavior() {
        if (this.state == 'idle' && this.seesCharacter()) {
            this.setState('alert');
        }
    }

    /**
     * Prüft, ob der Character nah genug ist, dass der Endboss ihn bemerkt.
     * @returns {boolean} true, wenn der Character in Sichtweite ist
     */
    seesCharacter() {
        if (!this.world) return false;
        let distance = this.positionX + this.offset.left - this.world.character.positionX;
        return distance < ENDBOSS_SIGHT_DISTANCE;
    }

    /**
     * Zeigt die Animation zum aktuellen Zustand. Weitere Zustände kommen Schritt für Schritt dazu.
     */
    updateAnimation() {
        if (this.state == 'alert') {
            this.playOnce(this.alertImages, () => this.setState('walk'));
        } else if (this.state == 'walk') {
            this.playAnimation(this.walkImages);
        } else {
            this.img = this.imageCache[this.walkImages[0]];   // idle: steht still
        }
    }

    /**
     * Wechselt den Zustand und startet dessen Animation von vorne.
     * @param {string} state - neuer Zustand, z. B. 'alert' oder 'walk'
     */
    setState(state) {
        if (this.state == state) return;
        this.state = state;
        this.onceFrame = 0;
        this.currentImage = 0;
    }
}
