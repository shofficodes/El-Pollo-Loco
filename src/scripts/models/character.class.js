class Character extends MovableObjects {
    characterImgs = [
        'assets/imgs/character/walk_1.png',
        'assets/imgs/character/walk_2.png',
        'assets/imgs/character/walk_3.png',
        'assets/imgs/character/walk_4.png',
        'assets/imgs/character/walk_5.png',
        'assets/imgs/character/walk_6.png'
    ];

    constructor() {
        super().loadImage('assets/imgs/character/walk_1.png');
        this.loadImages(this.characterImgs);

        this.animate();
    }

    world;
    movementSpeed = 5;

    animate() {

        setInterval(() => {
            if (this.world.keyboard.left && this.positionX > 0) {
                this.positionX -= this.movementSpeed;
                this.otherDirection = true;
            }
            if (this.world.keyboard.right && this.world.level.levelEndX > this.positionX) {
                this.positionX += this.movementSpeed;
                this.otherDirection = false;
            }
            this.world.camera_x = -this.positionX + 100;
        }, 1000 / 60);

        setInterval(() => {
            if (this.world.keyboard.right || this.world.keyboard.left) {
                let i = this.currentImage % this.characterImgs.length;
                let path = this.characterImgs[i];
                this.img = this.imageCache[path];
                this.currentImage++;

            }
        }, 1000 / 9);
    }

    jump() {

    }

}