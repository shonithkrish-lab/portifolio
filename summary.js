'use strict';

var summaryState = {
  create: function() {
    bitmapTextCentered(90, 'engeexpa', 'STAGE CLEARED', 38);

    // --- Define your profile sections ---
    this.sections = [
      { // Level 1 → Skills
        title: "SKILLS",
        lines: [
          "Skill 1: JavaScript",
          "Skill 2: HTML & CSS",
          "Skill 3: SQL",
          "Skill 4: Python",
          "Skill 5: Git"
        ]
      },
      { // Level 2 → Education
        title: "EDUCATION",
        lines: [
          "BSc Electronics — Calicut University (2020–2023)",
          "MSc Informatics — Delhi University (2024–26)"
        ]
      },
      { // Level 3 → Projects
        title: "PROJECTS",
        lines: [
          "Project One — Gamified Resume",
          "Project Two — Brain Tumor Analysis"
        ]
      },
      { // Level 4 → About / Contact
        title: "ABOUT / CONTACT",
        lines: [
          "Frontend developer, game enthusiast",
          "Email: email@example.com · GitHub: github.com/yourhandle"
        ]
      }
    ];

    // Determine which section to show based on level
    var sectionIndex = (game.global.level - 1) % this.sections.length;
    this.currentSection = this.sections[sectionIndex];
    this.panelTexts = [];

    this.showSection();

    // Input keys to go to next level or win
    var enterKey = game.input.keyboard.addKey(Phaser.Keyboard.ENTER);
    var spaceKey = game.input.keyboard.addKey(Phaser.Keyboard.SPACEBAR);
    enterKey.onDown.addOnce(this.next, this);
    spaceKey.onDown.addOnce(this.next, this);

    // Play finish sound
    game.sound.stopAll();
    this.bgmSound = game.add.audio('finish');
    this.bgmSound.play();

    // Increment level for next time (but stop at final)
    var storage = new Storage();
    if (game.global.level < game.global.totalLevels) {
      game.global.level += 1;
      storage.save('level.current', game.global.level);
    } else {
      // Final level reached → show win screen
      this.showWinMessage();
      game.state.start('win');
    }
  },

  showSection: function() {
    // Clear previous panel texts
    if (this.panelTexts.length > 0) {
      this.panelTexts.forEach(function(t) { t.destroy(); });
    }

    // Show section title
    this.panelTexts.push(bitmapTextCentered(150, 'engeexpa', this.currentSection.title, 32));

    // Show lines
    var startY = 200;
    var stepY = 35;
    for (var i = 0; i < this.currentSection.lines.length; i++) {
      this.panelTexts.push(bitmapTextCentered(startY + i * stepY, 'engeexpa', this.currentSection.lines[i], 22));
    }

    // Instructions
    this.panelTexts.push(bitmapTextCentered(game.world.height - 60, 'engeexpa', 'Press ENTER or SPACE to continue', 18));
  },

  next: function() {
    // Stop further progression beyond totalLevels
    if (game.global.level > game.global.totalLevels) {
      this.showWinMessage();
      game.state.start('win');
    } else if (game.global.level === game.global.totalLevels) {
      this.showWinMessage();
      game.state.start('win');
    } else {
      game.state.start('play');
    }
  },

  showWinMessage: function() {
    // Optional: Display a win banner before switching to the win state
    bitmapTextCentered(150, 'engeexpa', '🎉 YOU CLEARED ALL 6 LEVELS! 🎉', 32);
    bitmapTextCentered(200, 'engeexpa', 'Congratulations, you finished the game.', 24);
  }
};
