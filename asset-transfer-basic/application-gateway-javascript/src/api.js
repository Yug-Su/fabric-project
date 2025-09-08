const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { connect } = require('./fabricUtils');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let contract;

async function init() {
  contract = await connect();
}
init().catch(console.error);

// GET /assets => retourne tous les assets
app.get('/assets', async (req, res) => {
  try {
    const result = await contract.evaluateTransaction('GetAllAssets');
    res.json(JSON.parse(result.toString()));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /assets => créer un nouvel asset
app.post('/assets', async (req, res) => {
  try {
    const { ID, Color, Size, Owner, AppraisedValue } = req.body;
    await contract.submitTransaction('CreateAsset', ID, Color, Size.toString(), Owner, AppraisedValue.toString());
    res.json({ message: 'Asset créé' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /transfer => transférer un asset
app.post('/transfer', async (req, res) => {
  try {
    const { ID, newOwner } = req.body;
    await contract.submitTransaction('TransferAsset', ID, newOwner);
    res.json({ message: 'Asset transféré' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});

// POST /assets - créer un asset
app.post('/assets', async (req, res) => {
  try {
    const { ID, Color, Size, Owner, AppraisedValue } = req.body;
    const contract = await connect();
    await contract.submitTransaction('CreateAsset', ID, Color, Size.toString(), Owner, AppraisedValue.toString());
    res.status(201).send('Asset créé');
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// POST /transfer - transférer un asset
app.post('/transfer', async (req, res) => {
  try {
    const { ID, NewOwner } = req.body;
    const contract = await connect();
    await contract.submitTransaction('TransferAsset', ID, NewOwner);
    res.status(200).send('Asset transféré');
  } catch (error) {
    res.status(500).send(error.message);
  }
});
