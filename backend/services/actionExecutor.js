module.exports = {

    async execute(actions = []) {

        return actions.map(a => ({
            action: a,
            status: "simulated"
        }));
    }
};