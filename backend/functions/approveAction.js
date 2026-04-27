const { app } = require('@azure/functions');
const approvalService = require('../services/approvalService');

app.http('approveAction', {
    methods: ['POST'],
    route: 'approvals/decision',

    handler: async (req) => {

        const { id, decision } = await req.json();

        return {
            status: 200,
            jsonBody: await approvalService.decideApproval(id, decision)
        };
    }
});