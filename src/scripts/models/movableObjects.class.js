class MovableObjects extends DrawableObject {
    speed = 0.15;
    otherDirection = false;

    hp = 100;

    offset = {
        top: 0,
        left: 0,
        right: 0,
        bottom: 0
    };

    isColliding(movableObject) {
        return this.positionX + this.width - this.offset.right > movableObject.positionX + movableObject.offset.left &&
            this.positionY + this.height - this.offset.bottom > movableObject.positionY + movableObject.offset.top &&
            this.positionX + this.offset.left < movableObject.positionX + movableObject.width - movableObject.offset.right &&
            this.positionY + this.offset.top < movableObject.positionY + movableObject.height - movableObject.offset.bottom;
    }

    onceFrame = 0;   // aktueller Frame einer einmal abgespielten Animation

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

    playAnimation(arr) {
        let i = this.currentImage % arr.length;
        this.img = this.imageCache[arr[i]];
        this.currentImage++;
    }

    speedY = 0;
    acceleration = 2.5;

    applyGravity() {
        setStoppableInterval(() => {
            if (this.isAboveGround() || this.speedY > 0) {
                this.positionY -= this.speedY;
                this.speedY -= this.acceleration;
            }
        }, 1000 / 25);
    }

    isAboveGround() {
        return this.positionY < 350;
    }

    moveLeft() {
        this.positionX -= this.speed;
    }

    moveRight() {
        this.positionX += this.speed;
    }

    jump() {
        this.speedY = 30;
    }

    hit(damage = 10) {
        this.hp -= damage;
        if (this.hp < 0) {
            this.hp = 0;
        } else {
            this.lastHit = new Date().getTime();
        }
    }

    isDead() {
        return this.hp == 0;
    }

    hasLeftLevel() {
        return this.positionX + this.width < 0;
    }

    // Standard: Gegner lassen sich nicht zertreten und verletzen immer (Huhn und Küken überschreiben das)
    canBeStompedBy(character) {
        return false;
    }

    isHarmless() {
        return false;
    }

    /**
     * Prüft, ob dieses Objekt gerade von oben auf ein anderes fällt.
     * @param {MovableObjects} target - das Objekt darunter
     * @returns {boolean} true, wenn es fällt und das Ziel berührt
     */
    isFallingOn(target) {
        return this.speedY < 0 && this.isAboveGround() && this.isColliding(target);
    }

    isHurt() {
        let timepassed = new Date().getTime() - this.lastHit;
        timepassed = timepassed / 500;
        return timepassed < 1;
    }
}