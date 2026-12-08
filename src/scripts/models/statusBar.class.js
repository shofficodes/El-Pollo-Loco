class StatusBar extends DrawableObject {
    IMAGES = [
        'assets/imgs/statusbar/health/0.png',
        'assets/imgs/statusbar/health/20.png',
        'assets/imgs/statusbar/health/40.png',
        'assets/imgs/statusbar/health/60.png',
        'assets/imgs/statusbar/health/80.png',
        'assets/imgs/statusbar/health/100.png'
    ];

    percentage = 100;

    constructor() {
        super();
        this.loadImages(this.IMAGES);
        this.setPercentage(100);
        this.positionX = 20;
        this.positionY = 20;
        this.width = 200;
        this.height = 60;
    }

    setPercentage(percentage) {
        this.percentage = percentage;
        let path = this.IMAGES[this.resolveImageIndex()];
        this.img = this.imageCache[path];
    }

    isHiddenByBlink() {
        let blinkPhase = Math.floor(new Date().getTime() / 250) % 2;
        let isEmpty = this.resolveImageIndex() == 0;
        let isDead = this.percentage == 0;
        return isEmpty && !isDead && blinkPhase == 0;
    }

    resolveImageIndex() {
        if (this.percentage == 100) {
            return 5;
        } else if (this.percentage > 80) {
            return 4;
        } else if (this.percentage > 60) {
            return 3;
        } else if (this.percentage > 40) {
            return 2;
        } else if (this.percentage > 20) {
            return 1;
        } else {
            return 0;
        }
    }
}