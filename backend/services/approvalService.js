const store = require('../storage/approvalStore');

module.exports = {

    async requestApproval(actions) {

        const record = await store.create(actions);

        return {
            approved: false,
            approvalId: record.id
        };
    },

    async decideApproval(id, decision) {
        return store.update(id, decision);
    },

    async listApprovals() {
        return store.list();
    }
};