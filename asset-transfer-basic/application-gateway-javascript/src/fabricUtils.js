const { Gateway, Wallets } = require('fabric-network');
const fs = require('fs');
const path = require('path');

async function connect() {
  const ccpPath = path.resolve(__dirname, '../../../test-network/organizations/peerOrganizations/org1.example.com/connection-org1.json');
  const ccp = JSON.parse(fs.readFileSync(ccpPath, 'utf8'));

  const walletPath = path.resolve(__dirname, './wallet');
  const wallet = await Wallets.newFileSystemWallet(walletPath);

  const gateway = new Gateway();
  await gateway.connect(ccp, {
    wallet,
    identity: 'User1@org1.example.com',
    discovery: { enabled: true, asLocalhost: true },
  });

  const network = await gateway.getNetwork('mychannel');
  const contract = network.getContract('basic');

  return contract;
}

module.exports = { connect };
































