class ThrowableObject extends MovableObjects {
    width = 60;
    height = 60;
    positionY = 390;

    offset = {
        top: 25,
        left: 5,
        right: 5,
        bottom: 5
    };

    // --- Wurf-Einstellungen (zum Optimieren) ---
    throwSpeedX = 7.5;      // Pixel pro Frame nach vorne
    throwSpeedY = 12.5;      // Startgeschwindigkeit nach oben
    gravity = 0.8;         // wie stark die Chili pro Frame nach unten gezogen wird
    groundY = 390;         // Höhe, auf der die Chili aufschlägt
    animationFps = 15;     // Geschwindigkeit von Rotation und Splash
    splashSize = 120;      // Größe der Splash-Animation

    rotationImages = [
        'assets/imgs/throwable/rotation/rotation_1.png',
        'assets/imgs/throwable/rotation/rotation_2.png',
        'assets/imgs/throwable/rotation/rotation_3.png',
        'assets/imgs/throwable/rotation/rotation_4.png'
    ];

    splashImages = [
        'assets/imgs/throwable/splash/splash_1.png',
        'assets/imgs/throwable/splash/splash_2.png',
        'assets/imgs/throwable/splash/splash_3.png',
        'assets/imgs/throwable/splash/splash_4.png',
        'assets/imgs/throwable/splash/splash_5.png',
        'assets/imgs/throwable/splash/splash_6.png'
    ];

    isFlying = false;
    isSplashing = false;
    isFinished = false;
    splashFrame = 0;
    flightIntervalId;
    animationIntervalId;

    constructor(x, y = 390) {
        super().loadImage('assets/imgs/throwable/ground/ground.png');

        this.positionX = x;
        this.positionY = y;
    }

    throw(throwLeft) {
        this.loadImages(this.rotationImages);
        this.loadImages(this.splashImages);
        this.img = this.imageCache[this.rotationImages[0]];

        this.otherDirection = throwLeft;
        this.speedY = this.throwSpeedY;
        this.isFlying = true;

        this.flightIntervalId = setStoppableInterval(() => this.updateFlight(), 1000 / 60);
        this.animationIntervalId = setStoppableInterval(() => this.updateAnimation(), 1000 / this.animationFps);
    }

    updateFlight() {
        if (!this.isFlying) return;
        let direction = this.otherDirection ? -1 : 1;
        this.positionX += this.throwSpeedX * direction;
        this.positionY -= this.speedY;
        this.speedY -= this.gravity;

        if (this.positionY >= this.groundY) {
            this.positionY = this.groundY;
            this.startSplash();
        }
    }

    startSplash() {
        this.isFlying = false;
        this.isSplashing = true;
        clearInterval(this.flightIntervalId);

        let centerX = this.positionX + this.width / 2;
        let bottomY = this.positionY + this.height;
        this.width = this.splashSize;
        this.height = this.splashSize;
        this.positionX = centerX - this.width / 2;
        this.positionY = bottomY - this.height * 0.75;
    }

    updateAnimation() {
        if (this.isFlying) {
            this.playAnimation(this.rotationImages);
        } else if (this.isSplashing) {
            this.playSplashAnimation();
        }
    }

    playSplashAnimation() {
        if (this.splashFrame < this.splashImages.length) {
            this.img = this.imageCache[this.splashImages[this.splashFrame]];
            this.splashFrame++;
        } else {
            this.isSplashing = false;
            this.isFinished = true;
            clearInterval(this.animationIntervalId);
        }
    }

    static spawnRandom(amount, minX, maxX) {
        let width = 60;
        let minDistance = width + width / 2;
        let freeSpace = (maxX - minX) - (amount - 1) * minDistance;
        let offsets = [];
        for (let i = 0; i < amount; i++) {
            offsets.push(Math.random() * freeSpace);
        }
        offsets.sort((a, b) => a - b);
        return offsets.map((offset, i) => new ThrowableObject(minX + offset + i * minDistance));
    }
}
