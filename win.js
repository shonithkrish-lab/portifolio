'use strict';

var winState = {
  create: function() {
    // --- Celebration header ---
    bitmapTextCentered(80, 'engeexpa', '🎉 YOU CLEARED ALL 6 LEVELS! 🎉', 38);
    bitmapTextCentered(150, 'engeexpa', 'Congratulations!', 25);
    bitmapTextCentered(180, 'engeexpa', 'Your You Finally Know everything about me', 25);
    bitmapTextCentered(210, 'engeexpa', 'Please Contact me on : shonithkrish@gmail.com', 25);

    // --- Instructions ---
    bitmapTextCentered(440, 'engeexpa', 'Press ENTER or SPACE to view your profile', 18);
    bitmapTextCentered(465, 'engeexpa', 'Press M to return to the Main Menu', 16);

    // --- Play background music ---
    game.sound.stopAll();
    this.bgmSound = game.add.audio('win');
    this.bgmSound.play();

    // --- Setup profile panels ---
    this.panels = [
      {
        title: "SKILLS",
        lines: [
          "• JavaScript (Phaser / Canvas)",
          "• HTML5 & CSS3",
          "• React / Next.js",
          "• Node.js / Express",
          "• Python / Data Analysis",
          "• Git, Docker"
        ]
      },
      {
        title: "EDUCATION",
        lines: [
          "• BSc Electronics — Calicut University (2020–2023)",
          "• MSc Informatics — Delhi University (2024–2026)"
        ]
      },
      {
        title: "PROJECTS",
        lines: [
          "• Project One — Gamified Resume",
          "  github.com/yourhandle/gamified-resume",
          "• Project Two — Brain Tumor Analysis",
          "  github.com/yourhandle/brain-tumor-analysis"
        ]
      },
      {
        title: "ABOUT / CONTACT",
        lines: [
          "Frontend developer & game enthusiast.",
          "Email: email@example.com",
          "GitHub: github.com/yourhandle"
        ]
      }
    ];

    this.currentPanel = -1; // start before first panel

    // --- Input keys ---
    var enterKey = game.input.keyboard.addKey(Phaser.Keyboard.ENTER);
    var spaceKey = game.input.keyboard.addKey(Phaser.Keyboard.SPACEBAR);
    enterKey.onDown.add(this.nextPanel, this);
    spaceKey.onDown.add(this.nextPanel, this);

    // --- Menu key ---
    var menuKey = game.input.keyboard.addKey(Phaser.Keyboard.M);
    menuKey.onDown.add(this.exit, this);
  },

  nextPanel: function() {
    // Remove previous panel texts if any
    if (this.panelTexts) {
      for (var i = 0; i < this.panelTexts.length; i++) {
        this.panelTexts[i].destroy();
      }
    }

    this.currentPanel++;
    if (this.currentPanel >= this.panels.length) {
      this.currentPanel = 0; // loop back to first panel
    }

    var panel = this.panels[this.currentPanel];
    this.panelTexts = [];

    // Show panel title
    this.panelTexts.push(bitmapTextCentered(120, 'engeexpa', panel.title, 32));

    // Show panel lines
    var startY = 170;
    var stepY = 30;
    for (var i = 0; i < panel.lines.length; i++) {
      this.panelTexts.push(bitmapTextCentered(startY + i * stepY, 'engeexpa', panel.lines[i], 20));
    }

    // Show instructions
    this.panelTexts.push(bitmapTextCentered(game.world.height - 60, 'engeexpa', 'Press ENTER or SPACE to continue panels', 16));
  },

  exit: function() {
    // Stop win music and return to main menu
    if (this.bgmSound && this.bgmSound.isPlaying) {
      this.bgmSound.stop();
    }
    game.state.start('menu');
  }
};
