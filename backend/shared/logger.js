module.exports = {
    withContext: (context) => ({
        info: (msg, data) => console.log("[INFO]", msg, safe(data)),
        warn: (msg, data) => console.warn("[WARN]", msg, safe(data)),
        error: (msg, data) => console.error("[ERROR]", msg, safe(data))
    })
};

function safe(input) {
    try {
        return typeof input === "string" ? input : JSON.stringify(input);
    } catch {
        return "[Unserializable]";
    }
}