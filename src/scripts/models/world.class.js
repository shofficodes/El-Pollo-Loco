class World {
    character = new Character();
    enemies = [
        new Chicken(),
        new Chicken(),
        new Chicken()
    ];
    clouds = [
        new Clouds('assets/imgs/backgrounds/clouds/cloud_1.png'),
        new Clouds('assets/imgs/backgrounds/clouds/cloud_2.png'),
        new Clouds('assets/imgs/backgrounds/clouds/cloud_3.png')
    ];
    backgroundObjects = [
        new BackgroundObject('assets/imgs/backgrounds/layers/1_sky.png', -719, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/2_mountains_far.png', -719, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/3_mesas_mid.png', -719, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/4_dunes_near.png', -719, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/5_ground.png', -719, 0),

        new BackgroundObject('assets/imgs/backgrounds/layers/1_sky.png', 0, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/2_mountains_far.png', 0, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/3_mesas_mid.png', 0, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/4_dunes_near.png', 0, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/5_ground.png', 0, 0),

        new BackgroundObject('assets/imgs/backgrounds/layers/1_sky.png', 719, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/2_mountains_far.png', 719, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/3_mesas_mid.png', 719, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/4_dunes_near.png', 719, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/5_ground.png', 719, 0),

        new BackgroundObject('assets/imgs/backgrounds/layers/1_sky.png', 719 * 2, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/2_mountains_far.png', 719 * 2, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/3_mesas_mid.png', 719 * 2, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/4_dunes_near.png', 719 * 2, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/5_ground.png', 719 * 2, 0),

        new BackgroundObject('assets/imgs/backgrounds/layers/1_sky.png', 719 * 3, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/2_mountains_far.png', 719 * 3, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/3_mesas_mid.png', 719 * 3, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/4_dunes_near.png', 719 * 3, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/5_ground.png', 719 * 3, 0)
    ];


    ctx;
    canvas;
    keyboard; 
    camera_x = 0;

    constructor(canvas, keyboard) {
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.ctx = canvas.getContext('2d');
        this.draw();
        this.setWorld();
    }

    setWorld() {
        this.character.world = this;
    }

    draw(){
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.translate(this.camera_x, 0);

        this.addObjectsToMap(this.backgroundObjects);
        this.addToMap(this.character);
        this.addObjectsToMap(this.enemies);
        this.addObjectsToMap(this.clouds);

        this.ctx.translate(-this.camera_x, 0);

        let self = this;
        requestAnimationFrame(function() {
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
    }
}
