class Chicken extends MovableObjects {
    chickenImages = [
        'assets/imgs/enemies/chicken/chicken_normal/1.png',
        'assets/imgs/enemies/chicken/chicken_normal/2.png',
        'assets/imgs/enemies/chicken/chicken_normal/3.png',
        'assets/imgs/enemies/chicken/chicken_normal/4.png',
        'assets/imgs/enemies/chicken/chicken_normal/5.png',
        'assets/imgs/enemies/chicken/chicken_normal/6.png'
    ];

    offset = {
        top: 16,
        left: 6,
        right: 6,
        bottom: 0
    };

    constructor() {
        super().loadImage('assets/imgs/enemies/chicken/chicken_normal/1.png');

        this.positionX = 200 + Math.random() * 500;

        this.loadImages(this.chickenImages);
        this.speed = 0.15 + Math.random() * 0.5;
        this.applyGravity();
        this.animate();
    }

    animate() {
        setStoppableInterval(() => this.moveLeft(), 1000 / 60);
        setStoppableInterval(() => this.playAnimation(this.chickenImages), 1000 / 9);
    }

}
