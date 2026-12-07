class Character extends MovableObjects {
    characterImgs = [
        'assets/imgs/character/walk_1.png',
        'assets/imgs/character/walk_2.png',
        'assets/imgs/character/walk_3.png',
        'assets/imgs/character/walk_4.png',
        'assets/imgs/character/walk_5.png',
        'assets/imgs/character/walk_6.png'
    ];

    characterImgsJump = [
        'assets/imgs/character/jump_1.png',
        'assets/imgs/character/jump_2.png',
        'assets/imgs/character/jump_3.png',
        'assets/imgs/character/jump_4.png',
        'assets/imgs/character/jump_5.png',
        'assets/imgs/character/jump_6.png'
    ];

    constructor() {
        super().loadImage('assets/imgs/character/walk_1.png');
        this.loadImages(this.characterImgs);
        this.loadImages(this.characterImgsJump);
        this.applyGravity();

        this.animate();
    }

    world;
    speed = 5;

    offset = {
        top: 9,
        left: 22,
        right: 19,
        bottom: 3
    };

    animate() {
        setInterval(() => {
            if (this.world.keyboard.left && this.positionX > 0) {
                this.moveLeft();
                this.otherDirection = true;
            }
            if (this.world.keyboard.right && this.world.level.levelEndX > this.positionX) {
                this.moveRight();
                this.otherDirection = false;
            }
            if (this.world.keyboard.up || this.world.keyboard.space) {
                if(this.isAboveGround() == false) {
                    this.jump();
                }
            }
            this.world.camera_x = -this.positionX + 100;
        }, 1000 / 60);

        setInterval(() => {
            if (this.isAboveGround()) {
                this.playAnimation(this.characterImgsJump);
            } else {
                if (this.world.keyboard.right || this.world.keyboard.left) {
                    this.playAnimation(this.characterImgs);
                }
            }
        }, 1000 / 9);
    }
}