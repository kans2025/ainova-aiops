module.exports = {

    mapToSupportedActions(actions = []) {

        if (!Array.isArray(actions)) return [];

        return [...new Set(
            actions
                .filter(a => typeof a === "string")
                .map(a => a.toLowerCase())
                .map(a => {
                    if (a.includes("restart")) return "restart service";
                    if (a.includes("scale")) return "scale instance";
                    return null;
                })
                .filter(Boolean)
        )];
    }
};