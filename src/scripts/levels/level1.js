let level1;

function initLevel() {
    level1 = new Level(
        [
            new Chicken(),
            new Chicken(),
            new Chicken(), 
            new Endboss()
        ],
        [
            new Clouds('assets/imgs/backgrounds/clouds/cloud_1.png'),
            new Clouds('assets/imgs/backgrounds/clouds/cloud_2.png'),
            new Clouds('assets/imgs/backgrounds/clouds/cloud_3.png')
        ],
        [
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
        ],
        ThrowableObject.spawnRandom(5, 200, 700)
    );
}
