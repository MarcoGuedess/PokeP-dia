const UtilService = {
  capitalizeName(name) {
    return name.charAt(0).toUpperCase() + name.slice(1);
  },

  formatTime(seconds) {
    return `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, '0')}`;
  },

  normalizeString(str) {
    return str.toLowerCase().replace(/[^a-z0-9]/g, '');
  },

  checkAnswer(guess, correctAnswer) {
    return this.normalizeString(guess) === this.normalizeString(correctAnswer);
  }
};