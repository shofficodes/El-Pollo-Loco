const CHARACTER_SLEEP_DELAY = 2500;    // nach so vielen ms ohne Eingabe schläft Pepe ein (DA: spätestens nach 15 s)

const CHARACTER_KNOCKBACK_SPEED_X = 6;     // Rückstoß nach hinten bei Schaden (Pixel pro Frame, wird schnell langsamer)
const CHARACTER_KNOCKBACK_SPEED_Y = 12.5;  // kleiner Hüpfer nach oben (Sprung: 30); Vielfaches der Schwerkraft 2,5, sonst landet Pepe unter der Bodenlinie
const CHARACTER_KNOCKBACK_FRICTION = 0.4;  // so viel langsamer wird der Rückstoß pro Frame (ca. 45 px, 0,25 s ohne Steuerung)
const CHARACTER_KNOCKBACK_LOCK = 600;      // so lange (ms ab Treffer) kann Pepe nicht zurück Richtung Gegner laufen und nichts zertreten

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
    knockbackSpeedX = 0;                     // aktueller Rückstoß, negativ = nach links; solange er läuft, gibt es keine Steuerung
    knockbackDirection = 0;                  // Richtung des letzten Rückstoßes (-1 links, 1 rechts)
    knockbackTime = 0;                       // Zeitpunkt des letzten Rückstoßes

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
            if (this.knockbackSpeedX != 0) {
                this.updateKnockback();
                this.world.camera_x = -this.positionX + 100;
                return;
            }
            if (this.world.keyboard.left && this.positionX > this.world.level.levelStartX && !this.isMoveLocked(-1)) {
                this.moveLeft();
                this.otherDirection = true;
            }
            if (this.world.keyboard.right && this.world.level.levelEndX > this.positionX && !this.isMoveLocked(1)) {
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

    /**
     * Schleudert Pepe nach einem Treffer ein Stück weg vom Gegner und leicht nach oben.
     * @param {number} [sourceX] - Mitte des Verursachers; ohne Angabe geht es entgegen der Blickrichtung
     */
    knockBack(sourceX) {
        let centerX = this.positionX + this.width / 2;
        let direction = sourceX === undefined ? (this.otherDirection ? 1 : -1) : (centerX < sourceX ? -1 : 1);
        this.knockbackSpeedX = direction * CHARACTER_KNOCKBACK_SPEED_X;
        this.knockbackDirection = direction;
        this.knockbackTime = new Date().getTime();
        if (!this.isAboveGround()) {
            this.speedY = CHARACTER_KNOCKBACK_SPEED_Y;
        }
    }

    /**
     * Kurz nach einem Treffer darf Pepe nicht zurück zum Gegner laufen (weg von ihm schon).
     * @param {number} direction - gewünschte Laufrichtung (-1 links, 1 rechts)
     * @returns {boolean} true, wenn diese Richtung gerade gesperrt ist
     */
    isMoveLocked(direction) {
        return this.isRecoveringFromHit() && direction == -this.knockbackDirection;
    }

    /**
     * @returns {boolean} true kurz nach einem Treffer: dann kann Pepe auch keinen Gegner zertreten
     */
    isRecoveringFromHit() {
        return new Date().getTime() - this.knockbackTime < CHARACTER_KNOCKBACK_LOCK;
    }

    // bewegt Pepe mit dem Rückstoß, bremst ihn ab und hält ihn im Level
    updateKnockback() {
        let level = this.world.level;
        this.positionX = Math.min(Math.max(this.positionX + this.knockbackSpeedX, level.levelStartX), level.levelEndX);
        let speed = Math.max(0, Math.abs(this.knockbackSpeedX) - CHARACTER_KNOCKBACK_FRICTION);
        this.knockbackSpeedX = Math.sign(this.knockbackSpeedX) * speed;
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