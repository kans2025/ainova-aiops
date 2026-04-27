module.exports = {

    buildIncidentPrompt(data = {}) {

        // 🔷 Normalize logs safely
        const logs = Array.isArray(data.logs)
            ? data.logs.join("\n")
            : (typeof data.logs === "string" ? data.logs : "");

        // 🔷 Safe fallback values
        const error = data.error || "Unknown error";
        const resource = data.resource || "Unknown resource";

        // 🔥 STRICT JSON ENFORCEMENT PROMPT
        return `
You are an expert AIOps system.

Your task is to analyze an incident and return ONLY valid JSON.

STRICT RULES:
- DO NOT include explanations
- DO NOT include markdown
- DO NOT include code blocks
- DO NOT include any text outside JSON
- Output MUST be valid JSON
- recommended_actions MUST be practical and executable

RESPONSE FORMAT (STRICT):
{
  "root_cause": "short description",
  "severity": "Low | Medium | High",
  "confidence": 0.0,
  "recommended_actions": [
    "action 1",
    "action 2"
  ]
}

INCIDENT INPUT:
Error: ${error}
Resource: ${resource}
Logs:
${logs}

Return ONLY JSON.
`;
    }

};