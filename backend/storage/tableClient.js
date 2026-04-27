const { TableClient } = require("@azure/data-tables");

module.exports = {
    getTableClient(tableName) {
        return TableClient.fromConnectionString(
            process.env.AZURE_STORAGE_CONNECTION_STRING,
            tableName,
            { allowInsecureConnection: true }
        );
    }
};