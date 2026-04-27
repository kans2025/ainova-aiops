const axios = require('axios');

module.exports = {
    async generate(prompt) {

        const res = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                contents: [{ parts: [{ text: prompt }] }]
            }
        );

        return res.data.candidates[0].content.parts[0].text;
    }
};
