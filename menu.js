'use strict';

var menuState = {
  create: function () {
    // Stop all previous sounds
    game.sound.stopAll();

    // --- TITLE IMAGE ---
    var title = game.add.image(game.world.centerX, game.world.centerY - 80, 'title');
    title.anchor.setTo(0.5, 0.5);

    // Make the title smaller (e.g., 60% of original size)
    title.scale.setTo(0.6, 0.6);

    // Optional smooth fade-in
    title.alpha = 0;
    game.add.tween(title).to({ alpha: 1 }, 1000, Phaser.Easing.Linear.None, true);

   
    // --- PRESS ENTER LABEL ---
    bitmapTextCentered(350, uiFonts.TITLE, 'Press ENTER to start', 28);

    // --- CREDITS TEXT ---
    var licenseLabel = game.add.text(
      game.world.centerX,
      470,
      'Created by Shonith.',
      { font: '12px Arial', fill: '#fff', align: 'center' }
    );
    licenseLabel.anchor.set(0.5);

    // --- LEVEL SELECTION LOGIC ---
    var storage = new Storage();
    this.currentLevel = parseInt(storage.read('level.current'));

    if (this.enableLevelSelection()) {
      this.level = this.currentLevel;
      this.selectLabel = game.add.bitmapText(190, 280, uiFonts.TITLE, 'Select level', 30);
      this.arrowLeft = game.add.sprite(375, 290, 'arrowleft');
      this.arrowRight = game.add.sprite(455, 290, 'arrowright');
      this.levelLabel = game.add.bitmapText(408, 285, uiFonts.TITLE, '00', 30);

      var moveLeft = game.input.keyboard.addKey(Phaser.Keyboard.LEFT);
      var moveRight = game.input.keyboard.addKey(Phaser.Keyboard.RIGHT);
      moveLeft.onDown.add(this.decreaseLevel, this);
      moveRight.onDown.add(this.increaseLevel, this);
    }

    // --- ENTER TO START ---
    var enterKey = game.input.keyboard.addKey(Phaser.Keyboard.ENTER);
    enterKey.onDown.addOnce(this.start, this);

    // --- PLAY BACKGROUND MUSIC ---
    this.bgmSound = game.add.audio('main');
    this.bgmSound.play();
  },

  enableLevelSelection: function () {
    return this.currentLevel !== null && this.currentLevel > 1;
  },

  decreaseLevel: function () {
    this.level -= 1;
    if (this.level < 1) this.level = 1;
  },

  increaseLevel: function () {
    this.level += 1;
    if (this.level > this.currentLevel) this.level = this.currentLevel;
  },

  start: function () {
    if (this.enableLevelSelection()) {
      game.global.level = this.level;
      game.state.start('play');
    } else {
      game.state.start('intro');
    }
  },

  update: function () {
    if (this.enableLevelSelection()) {
      var level = this.level.toString();
      this.levelLabel.setText(level);

      if (this.level === this.currentLevel) {
        this.arrowLeft.revive();
        this.arrowRight.kill();
      } else if (this.level === 1) {
        this.arrowLeft.kill();
        this.arrowRight.revive();
      } else {
        this.arrowLeft.revive();
        this.arrowRight.revive();
      }
    }
  },
};
