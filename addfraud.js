const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// Update FraudWatch card description
html = html.replace(
  'On-chain fraud detection and USDC escrow freeze. Flag bad actors before money moves.',
  'Autonomous fraud detection. Suspicious activity detected — USDC freezes instantly. No human needed to pull the trigger.'
);

fs.writeFileSync('index.html', html);
console.log('Done');
