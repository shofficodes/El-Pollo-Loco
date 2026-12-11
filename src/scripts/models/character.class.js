const CHARACTER_SLEEP_DELAY = 2500;    // nach so vielen ms ohne Eingabe schläft Pepe ein (DA: spätestens nach 15 s)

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

    characterImgsFallAsleep = [            // gähnen, Augen zu, Kopf sackt ab (jeder Frame doppelt = langsamer)
        'assets/imgs/character/sleep/fall_asleep_1.png',
        'assets/imgs/character/sleep/fall_asleep_1.png',
        'assets/imgs/character/sleep/fall_asleep_2.png',
        'assets/imgs/character/sleep/fall_asleep_2.png',
        'assets/imgs/character/sleep/fall_asleep_3.png',
        'assets/imgs/character/sleep/fall_asleep_3.png'
    ];

    characterImgsSleep = [                 // schlafen mit aufsteigenden Zs (jeder Frame dreifach = ruhiges Atmen)
        'assets/imgs/character/sleep/sleep_1.png',
        'assets/imgs/character/sleep/sleep_1.png',
        'assets/imgs/character/sleep/sleep_1.png',
        'assets/imgs/character/sleep/sleep_2.png',
        'assets/imgs/character/sleep/sleep_2.png',
        'assets/imgs/character/sleep/sleep_2.png',
        'assets/imgs/character/sleep/sleep_3.png',
        'assets/imgs/character/sleep/sleep_3.png',
        'assets/imgs/character/sleep/sleep_3.png',
        'assets/imgs/character/sleep/sleep_4.png',
        'assets/imgs/character/sleep/sleep_4.png',
        'assets/imgs/character/sleep/sleep_4.png'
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
        this.loadImages(this.characterImgsFallAsleep);
        this.loadImages(this.characterImgsSleep);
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
    lastActionTime = new Date().getTime();   // letzte Eingabe oder letzter Treffer
    hasFallenAsleep = false;                 // Einschlaf-Animation ist durch, jetzt läuft die Schlafschleife

    offset = {
        top: 9,
        left: 22,
        right: 19,
        bottom: 3
    };

    animate() {
        setStoppableInterval(() => {
            if (this.isDead()) return;
            if (this.isActive()) {
                this.wakeUp();
            }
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
            } else if (this.isSleeping()) {
                this.playSleepAnimation();
            } else {
                this.playAnimation(this.characterImgsIdle);
            }
        }, 1000 / 9);
    }

    /**
     * @returns {boolean} true, wenn der Spieler gerade etwas tut (laufen, springen, werfen) oder Pepe getroffen wird
     */
    isActive() {
        let keyboard = this.world.keyboard;
        return keyboard.left || keyboard.right || keyboard.up || keyboard.space || keyboard.d || this.isHurt();
    }

    // merkt sich die Zeit; schläft Pepe gerade, wacht er auf und die Einschlaf-Animation beginnt beim nächsten Mal von vorn
    wakeUp() {
        this.lastActionTime = new Date().getTime();
        this.hasFallenAsleep = false;
        this.onceFrame = 0;
    }

    isSleeping() {
        return new Date().getTime() - this.lastActionTime > CHARACTER_SLEEP_DELAY;
    }

    // erst einmal einschlafen, danach in der Schlafschleife bleiben
    playSleepAnimation() {
        if (this.hasFallenAsleep) {
            this.playAnimation(this.characterImgsSleep);
        } else {
            this.playOnce(this.characterImgsFallAsleep, () => {
                this.hasFallenAsleep = true;
                this.currentImage = 0;   // Schlafschleife beginnt mit dem ersten Z
            });
        }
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