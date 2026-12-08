class World {
    character = new Character();
    level = level1;


    ctx;
    canvas;
    keyboard; 
    camera_x = 0;
    animationFrameId;
    statusBar = new StatusBar();
    chiliBar = new ChiliStatusBar();

    constructor(canvas, keyboard) {
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.ctx = canvas.getContext('2d');
        this.draw();
        this.setWorld();
        this.checkCollisions();
    }

    checkCollisions() {
        setStoppableInterval(() => {
            this.level.enemies.forEach((enemy) => {
                if (this.character.isColliding(enemy)) {
                    this.character.hit();
                    this.statusBar.setPercentage(this.character.hp);
                }
            });
        }, 200);
    }

    setWorld() {
        this.character.world = this;
    }

    draw(){
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.translate(this.camera_x, 0);

        this.addObjectsToMap(this.level.backgroundObjects);
        this.addObjectsToMap(this.level.throwableObjects);
        this.addToMap(this.character);
        this.addObjectsToMap(this.level.enemies);
        this.addObjectsToMap(this.level.clouds);

        this.ctx.translate(-this.camera_x, 0);
        if (!this.statusBar.isHiddenByBlink()) {
            this.addToMap(this.statusBar);
        }
        this.addToMap(this.chiliBar);

        let self = this;
        this.animationFrameId = requestAnimationFrame(function() {
            self.draw();
        });
    }

    addObjectsToMap(objects) {
        objects.forEach(o => {
            this.addToMap(o);
        });
    }

    addToMap(movableObject) {
        if (movableObject.otherDirection) {
            this.ctx.save();
            this.ctx.translate(movableObject.width, 0);
            this.ctx.scale(-1, 1);
            movableObject.positionX = movableObject.positionX * -1;
        }
        this.ctx.drawImage(movableObject.img, movableObject.positionX, movableObject.positionY, movableObject.width, movableObject.height);
        if (movableObject.otherDirection) {
            movableObject.positionX = movableObject.positionX * -1;
            this.ctx.restore();
        }
        movableObject.drawFrame(this.ctx);
    }
}
