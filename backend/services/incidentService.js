const orchestrator = require('../llm/llmOrchestrator');
const guardrails = require('../shared/guardrails');

module.exports = {

    async analyze(data) {

        const prompt = guardrails.buildIncidentPrompt(data);

        const response = await orchestrator.generate(prompt);

        let parsed;

        try {
            // 🔥 Extract JSON block safely
            const match = response.match(/\{[\s\S]*\}/);

            if (match) {
                parsed = JSON.parse(match[0]);
            } else {
                throw new Error("No JSON found");
            }

        } catch (err) {

            console.warn("LLM parsing failed:", response);

            parsed = {
                root_cause: "Unknown",
                severity: "Low",
                confidence: 0,
                recommended_actions: []
            };
        }

        return parsed;
    }
};