'use strict';

// --- LOAD STATE ---
var loadState = {
  preload: function () {
    // Display "Loading..." text
    bitmapTextCentered(150, 'engeexpa', 'Loading...', 30);

    // Progress bar
    var progressBar = game.add.sprite(game.world.centerX, 200, 'progressbar');
    progressBar.anchor.setTo(0.5, 0.5);
    game.load.setPreloadSprite(progressBar);

    // --- Fonts ---
    game.load.bitmapFont('zerothre', 'assets/fonts/zerothre.png', 'assets/fonts/zerothre.fnt');
    game.load.bitmapFont('record', 'assets/fonts/record.png', 'assets/fonts/record.fnt');
    game.load.bitmapFont('instructions', 'assets/fonts/instructions.png', 'assets/fonts/instructions.fnt');

    // --- Images ---
    game.load.image('title', 'assets/images/title.png');
    game.load.image('walls', 'assets/images/walls.png');
    game.load.image('grounds', 'assets/images/grounds.png');
    game.load.image('summary', 'assets/images/summary.png');
    game.load.image('menu', 'assets/images/menu.png');
    game.load.image('cursor', 'assets/images/cursor.png');
    game.load.image('hud', 'assets/images/hud.png');
    game.load.image('arrowleft', 'assets/images/arrow-left.png');
    game.load.image('arrowright', 'assets/images/arrow-right.png');
    game.load.image('creativecommons', 'assets/images/cc-by-nc-sa-88x31.png');

    // --- Spritesheets ---
    game.load.spritesheet('hero', 'assets/images/character.png', 32, 32);
    game.load.spritesheet('capsules', 'assets/images/capsules.png', 32, 32);
    game.load.spritesheet('viruses', 'assets/images/viruses.png', 32, 32);
    game.load.spritesheet('changers', 'assets/images/changers.png', 32, 32);
    game.load.spritesheet('transformation', 'assets/images/transformation.png', 32, 32);

    // --- Sound Effects ---
    game.load.audio('capture', 'assets/sounds/capture.mp3');
    game.load.audio('changer', 'assets/sounds/changer.mp3');
    game.load.audio('walking', 'assets/sounds/walking.mp3');
    game.load.audio('option', 'assets/sounds/cursor.mp3');
    game.load.audio('select', 'assets/sounds/select.mp3');
    game.load.audio('win', 'assets/sounds/win.mp3');
    game.load.audio('blocked', 'assets/sounds/blocked.mp3');

    // --- Background Music ---
    game.load.audio('main', 'assets/sounds/main.mp3', 0.75, true);
    game.load.audio('finish', 'assets/sounds/finish.mp3', 0.75);
    game.load.audio('track1', 'assets/sounds/track1.mp3', 0.75, true);
    game.load.audio('track2', 'assets/sounds/track2.mp3', 0.75, true);
    game.load.audio('track3', 'assets/sounds/track3.mp3', 0.75, true);
    game.load.audio('track4', 'assets/sounds/track4.mp3', 0.75, true);
    game.load.audio('track5', 'assets/sounds/track5.mp3', 0.75, true);
    game.load.audio('track6', 'assets/sounds/track6.mp3', 0.75, true);

    // --- Tilemaps (Levels) ---
    for (var i = 1; i <= game.global.totalLevels; i++) {
      game.load.tilemap(
        i.toString(),
        'assets/maps/' + i.toString() + '.json',
        null,
        Phaser.Tilemap.TILED_JSON
      );
    }
  },

  create: function () {
    // Add the title image, centered
    var title = game.add.sprite(game.world.centerX, game.world.centerY, 'title');
    title.anchor.setTo(0.5, 0.5);

    // Make the title smaller (e.g., 60% of original)
    title.scale.setTo(0.6, 0.6);

    // Optional fade-in effect
    title.alpha = 0;
    var tween = game.add.tween(title).to({ alpha: 1 }, 1000, Phaser.Easing.Linear.None, true);

    // After a short delay, start menu
    game.time.events.add(Phaser.Timer.SECOND * 1.5, function () {
      game.state.start('menu');
    });
  },
};
