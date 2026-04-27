const { app } = require('@azure/functions');
const incidentService = require('../services/incidentService');
const remediationService = require('../services/remediationService');

app.http('analyzeAndRemediate', {
    methods: ['POST'],
    route: 'incident/analyze-and-remediate',

    handler: async (req, ctx) => {

        const body = await req.json();

        const analysis = await incidentService.analyze(body);

        const remediation = await remediationService.execute(
            analysis,
            ctx,
            { dryRun: false }
        );

        return {
            status: 200,
            jsonBody: { analysis, remediation }
        };
    }
});