module.exports = {

    buildPrompt(template, data = {}) {
        if (typeof template !== "string") {
            template = JSON.stringify(template);
        }

        return template.replace(/\{\{(.*?)\}\}/g, (_, key) => {
            return data[key.trim()] || '';
        });
    }
};