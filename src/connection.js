const { Connection, clusterApiUrl } = require('@solana/web3.js');

const getRpcUrl = (network = 'mainnet-beta') => {
    const configuredRpcUrl = process.env.SOLANA_RPC_URL;
    if (configuredRpcUrl) {
        return configuredRpcUrl;
    }

    const cluster = network === 'devnet' ? 'devnet' : 'mainnet-beta';
    return clusterApiUrl(cluster);
};

const getConnection = (network = process.env.SOLANA_NETWORK || 'mainnet-beta') => {
    try {
        return new Connection(getRpcUrl(network), 'confirmed');
    } catch (error) {
        console.error('Error creating connection:', error);
        throw error;
    }
};

const connection = getConnection();

module.exports = { connection, getConnection, getRpcUrl };
