const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// Remove all existing live sections
html = html.replace(/<section style="padding:40px[^<]*<\/section>/gs, '');

// Add one clean live section before CTA
const liveSection = `<section style="padding:40px 24px;max-width:640px;margin:0 auto;"><div style="background:#111;border:1px solid rgba(0,255,136,0.2);border-radius:12px;padding:24px;text-align:center;"><div style="font-size:11px;color:#00ff88;text-transform:uppercase;letter-spacing:2px;margin-bottom:12px;">Live on Arc Testnet</div><div style="font-size:13px;color:#666;margin-bottom:16px;">CreatorPay pool balance — updated in real time</div><div id="liveBalance" style="font-size:36px;font-weight:900;color:#00ff88;">Loading...</div><div style="font-size:12px;color:#444;margin-top:8px;">USDC · Arc Testnet</div><div id="liveCreators" style="font-size:13px;color:#666;margin-top:12px;">— creators registered</div></div></section>`;

html = html.replace('<div class="cta">', liveSection + '<div class="cta">');

fs.writeFileSync('index.html', html);
console.log('Done');
