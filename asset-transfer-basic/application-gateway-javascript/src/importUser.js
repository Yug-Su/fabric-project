const { Wallets } = require('fabric-network');
const fs = require('fs');
const path = require('path');

async function main() {
  try {
    const walletPath = path.resolve(__dirname, './wallet');
    const wallet = await Wallets.newFileSystemWallet(walletPath);

    // Chemins des fichiers de clé privée et certificat
    const keyPath = path.resolve(__dirname, '../../../test-network/organizations/peerOrganizations/org1.example.com/users/User1@org1.example.com/msp/keystore');
    const certPath = path.resolve(__dirname, '../../../test-network/organizations/peerOrganizations/org1.example.com/users/User1@org1.example.com/msp/signcerts/cert.pem');

    // Lecture du contenu
    const [keyFile] = fs.readdirSync(keyPath);
    const privateKey = fs.readFileSync(path.join(keyPath, keyFile), 'utf8');
    const certificate = fs.readFileSync(certPath, 'utf8');

    // Création de l’identité X.509
    const identity = {
      credentials: {
        certificate,
        privateKey,
      },
      mspId: 'Org1MSP',
      type: 'X.509',
    };

    // Ajouter l’identité au wallet
    await wallet.put('User1@org1.example.com', identity);
    console.log('Identité importée dans le wallet avec succès');

  } catch (error) {
    console.error(`Erreur lors de l'import de l'identité: ${error}`);
    process.exit(1);
  }
}

main();
