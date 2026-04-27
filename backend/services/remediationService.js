const approvalService = require('./approvalService');
const actionMapper = require('../shared/actionMapper');

module.exports = {

    async execute(analysis, context, options = { dryRun: true }) {

        const actions = actionMapper.mapToSupportedActions(
            analysis.recommended_actions
        );

        if (!actions.length) {
            return { status: "blocked" };
        }

        const approval = await approvalService.requestApproval(actions);

        if (!approval.approved) {
            return {
                status: "pending-approval",
                approvalId: approval.approvalId,
                actions
            };
        }

        return { status: "executed" };
    }
};