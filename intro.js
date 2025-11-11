'use strict';

var introState = {
  create: function() {
    bitmapTextCentered(150, uiFonts.TITLE, 'Hi, Am Shonith', 26);
    bitmapTextCentered(180, uiFonts.TITLE, 'Am a Software Developer', 26);
    bitmapTextCentered(210, uiFonts.TITLE, 'tLets Play a Game and Find out few things About Me!', 26);
    bitmapTextCentered(250, uiFonts.TITLE, 'The future of humanity is in your hands...', 26);
    bitmapTextCentered(450, uiFonts.TITLE, 'Press ENTER to continue', 18);

    var enterKey = game.input.keyboard.addKey(Phaser.Keyboard.ENTER);
    enterKey.onDown.addOnce(this.start, this);
  },

  start: function() {
    game.state.start('play');
  }
};
