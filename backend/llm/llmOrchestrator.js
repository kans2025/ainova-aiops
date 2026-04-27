const gemini = require('./geminiAdapter');

module.exports = {
    async generate(prompt) {
        return gemini.generate(prompt);
    }
};