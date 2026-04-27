const { app } = require('@azure/functions');
const approvalService = require('../services/approvalService');

app.http('getApprovals', {
    methods: ['GET'],
    route: 'approvals',

    handler: async () => ({
        status: 200,
        jsonBody: await approvalService.listApprovals()
    })
});