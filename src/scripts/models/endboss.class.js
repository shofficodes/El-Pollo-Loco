class Endboss extends MovableObjects {
    height = 250;
    width = 312;          // Frames sind 320x256 px (links 48 px Platz für Ausfallschritte), gleiches Seitenverhältnis

    positionY = 200;
    hp = 3;

    offset = {
        top: 0,
        left: 55,         // 8 + 47 px leerer Rand links im Frame
        right: 0,
        bottom: 0
    };

    endbossImages = [
        'assets/imgs/enemies/endboss/walk/1.png',
        'assets/imgs/enemies/endboss/walk/2.png',
        'assets/imgs/enemies/endboss/walk/3.png',
        'assets/imgs/enemies/endboss/walk/4.png',
        'assets/imgs/enemies/endboss/walk/5.png',
        'assets/imgs/enemies/endboss/walk/6.png'
    ];

    constructor(x) {
        super().loadImage(this.endbossImages[0]);

        this.positionX = x;

        this.loadImages(this.endbossImages);

        this.animate();
    }

    animate() {
        setStoppableInterval(() => this.playAnimation(this.endbossImages), 1000 / 9);
    }
}