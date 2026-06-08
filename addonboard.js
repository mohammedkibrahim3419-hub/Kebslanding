const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const onboardSection = `
<section style="padding:60px 24px;max-width:640px;margin:0 auto;">
  <div style="font-size:11px;color:#00ff88;text-transform:uppercase;letter-spacing:2px;margin-bottom:12px;">Get started</div>
  <div style="font-size:26px;font-weight:900;margin-bottom:28px;">Three steps. That's it.</div>
  <div style="display:grid;gap:10px;">
    <div style="background:#111;border:1px solid #1a1a1a;border-radius:10px;padding:16px;display:flex;gap:16px;align-items:center;">
      <div style="min-width:36px;height:36px;background:rgba(0,255,136,0.1);border:1px solid rgba(0,255,136,0.3);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;color:#00ff88;font-size:13px;">1</div>
      <div><div style="font-weight:700;margin-bottom:2px;">Get a wallet</div><div style="font-size:13px;color:#666;">Download MetaMask and add Arc Testnet.</div></div>
    </div>
    <div style="background:#111;border:1px solid #1a1a1a;border-radius:10px;padding:16px;display:flex;gap:16px;align-items:center;">
      <div style="min-width:36px;height:36px;background:rgba(0,255,136,0.1);border:1px solid rgba(0,255,136,0.3);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;color:#00ff88;font-size:13px;">2</div>
      <div><div style="font-weight:700;margin-bottom:2px;">Register as a creator</div><div style="font-size:13px;color:#666;">Connect your wallet and enter your handle.</div></div>
    </div>
    <div style="background:#111;border:1px solid #1a1a1a;border-radius:10px;padding:16px;display:flex;gap:16px;align-items:center;">
      <div style="min-width:36px;height:36px;background:rgba(0,255,136,0.1);border:1px solid rgba(0,255,136,0.3);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;color:#00ff88;font-size:13px;">3</div>
      <div><div style="font-weight:700;margin-bottom:2px;">Get paid</div><div style="font-size:13px;color:#666;">Hit your engagement numbers. USDC lands in your wallet.</div></div>
    </div>
  </div>
</section>`;

html = html.replace('<div class="cta">', onboardSection + '<div class="cta">');
fs.writeFileSync('index.html', html);
console.log('Done');
