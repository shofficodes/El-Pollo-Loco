class Character extends MovableObjects {
    characterImgs = [
        'assets/imgs/character/walk/walk_1.png',
        'assets/imgs/character/walk/walk_2.png',
        'assets/imgs/character/walk/walk_3.png',
        'assets/imgs/character/walk/walk_4.png',
        'assets/imgs/character/walk/walk_5.png',
        'assets/imgs/character/walk/walk_6.png'
    ];

    characterImgsJump = [
        'assets/imgs/character/jump/jump_1.png',
        'assets/imgs/character/jump/jump_2.png',
        'assets/imgs/character/jump/jump_3.png',
        'assets/imgs/character/jump/jump_4.png',
        'assets/imgs/character/jump/jump_5.png',
        'assets/imgs/character/jump/jump_6.png'
    ];

    // Frames doppelt, damit das Stehen ruhiger wirkt als das Laufen: atmen, blinzeln, umschauen
    characterImgsIdle = [
        'assets/imgs/character/idle/idle_1.png',
        'assets/imgs/character/idle/idle_1.png',
        'assets/imgs/character/idle/idle_2.png',
        'assets/imgs/character/idle/idle_2.png',
        'assets/imgs/character/idle/idle_3.png',
        'assets/imgs/character/idle/idle_3.png',
        'assets/imgs/character/idle/idle_4.png',
        'assets/imgs/character/idle/idle_3.png',
        'assets/imgs/character/idle/idle_1.png',
        'assets/imgs/character/idle/idle_1.png',
        'assets/imgs/character/idle/idle_2.png',
        'assets/imgs/character/idle/idle_2.png',
        'assets/imgs/character/idle/idle_5.png',
        'assets/imgs/character/idle/idle_5.png',
        'assets/imgs/character/idle/idle_6.png',
        'assets/imgs/character/idle/idle_6.png'
    ];

    characterImgsHurt = [
        'assets/imgs/character/hurt/hurt_1.png',
        'assets/imgs/character/hurt/hurt_2.png',
        'assets/imgs/character/hurt/hurt_3.png'
    ];

    characterImgsDead = [
        'assets/imgs/character/dead/dead_1.png',
        'assets/imgs/character/dead/dead_2.png',
        'assets/imgs/character/dead/dead_3.png',
        'assets/imgs/character/dead/dead_4.png',
        'assets/imgs/character/dead/dead_5.png'
    ];

    constructor() {
        super().loadImage('assets/imgs/character/walk/walk_1.png');
        this.loadImages(this.characterImgs);
        this.loadImages(this.characterImgsJump);
        this.loadImages(this.characterImgsIdle);
        this.loadImages(this.characterImgsHurt);
        this.loadImages(this.characterImgsDead);
        this.filter = getEquippedItem('character').filter;   // Skin aus dem Shop
        this.applyGravity();

        this.animate();
    }

    world;
    speed = 5;
    deadFrame = 0;
    chiliAmmo = 3;
    maxChiliAmmo = 5;
    coins = 0;
    hasMasterCoin = false;

    offset = {
        top: 9,
        left: 22,
        right: 19,
        bottom: 3
    };

    animate() {
        setStoppableInterval(() => {
            if (this.isDead()) return;
            if (this.world.keyboard.left && this.positionX > this.world.level.levelStartX) {
                this.moveLeft();
                this.otherDirection = true;
            }
            if (this.world.keyboard.right && this.world.level.levelEndX > this.positionX) {
                this.moveRight();
                this.otherDirection = false;
            }
            if (this.world.keyboard.up || this.world.keyboard.space) {
                if (this.isAboveGround() == false) {
                    this.jump();
                }
            }
            this.world.camera_x = -this.positionX + 100;
        }, 1000 / 60);

        setStoppableInterval(() => {
            if (this.isDeadAnimationFinished()) {
                gameOver();
            } else if (this.isDead()) {
                this.playDeadAnimation();
            } else if (this.isHurt()) {
                this.playAnimation(this.characterImgsHurt);
            }
            else if (this.isAboveGround()) {
                this.playAnimation(this.characterImgsJump);
            } else if (this.world.keyboard.right || this.world.keyboard.left) {
                this.playAnimation(this.characterImgs);
            } else {
                this.playAnimation(this.characterImgsIdle);
            }
        }, 1000 / 9);
    }

    isDeadAnimationFinished() {
        return this.deadFrame >= this.characterImgsDead.length;
    }

    playDeadAnimation() {
        if (this.deadFrame < this.characterImgsDead.length) {
            this.img = this.imageCache[this.characterImgsDead[this.deadFrame]];
            this.deadFrame++;
        }
    }
}