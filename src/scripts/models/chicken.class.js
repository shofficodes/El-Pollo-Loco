class Chicken extends MovableObjects {
    constructor() {
        super().loadImage('assets/imgs/enemies/chicken/chicken_normal/1.png');

        this.positionX = 200 + Math.random() * 500;
    }

}
