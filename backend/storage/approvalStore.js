const { getTableClient } = require('./tableClient');

const TABLE_NAME = "approvals";

let clientPromise;

// 🔷 Lazy init + table creation
async function getClient() {

    if (!clientPromise) {
        clientPromise = (async () => {

            const client = getTableClient(TABLE_NAME);

            try {
                await client.createTable();   // 🔥 CREATE TABLE
                console.log("Table created");
            } catch (err) {
                if (err.statusCode === 409) {
                    console.log("Table already exists");
                } else {
                    throw err;
                }
            }

            return client;
        })();
    }

    return clientPromise;
}

module.exports = {

    async create(actions) {

        const client = await getClient();

        const id = Date.now().toString();

        await client.createEntity({
            partitionKey: "approval",
            rowKey: id,
            actions: JSON.stringify(actions),
            status: "pending",
            createdAt: new Date().toISOString()
        });

        return { id };
    },

    async list() {

        const client = await getClient();

        const results = [];

        for await (const e of client.listEntities()) {
            results.push({
                id: e.rowKey,
                actions: JSON.parse(e.actions),
                status: e.status,
                createdAt: e.createdAt
            });
        }

        return results;
    },

    async update(id, decision) {

        const client = await getClient();

        const entity = await client.getEntity("approval", id);

        entity.status = decision;

        await client.updateEntity(entity);

        return { id, status: decision };
    }
};