const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const liveSection = `
<section style="padding:40px 24px;max-width:640px;margin:0 auto;">
  <div style="background:#111;border:1px solid rgba(0,255,136,0.2);border-radius:12px;padding:24px;text-align:center;">
    <div style="font-size:11px;color:#00ff88;text-transform:uppercase;letter-spacing:2px;margin-bottom:12px;">Live on Arc Testnet</div>
    <div style="font-size:13px;color:#666;margin-bottom:16px;">CreatorPay pool balance — updated in real time</div>
    <div id="liveBalance" style="font-size:36px;font-weight:900;color:#00ff88;">Loading...</div>
    <div style="font-size:12px;color:#444;margin-top:8px;">USDC · Arc Testnet</div>
    <div id="liveCreators" style="font-size:13px;color:#666;margin-top:12px;">— creators registered</div>
  </div>
</section>`;

html = html.replace('<div class="built-on">', liveSection + '<div class="built-on">');

// Add ethers and live fetch script before </body>
html = html.replace('</body>', `
<script src="https://cdnjs.cloudflare.com/ajax/libs/ethers/6.7.0/ethers.umd.min.js"></script>
<script>
async function fetchLiveStats(){
  try{
    const rp = new ethers.JsonRpcProvider('https://arc-testnet.drpc.org');
    const TRIGGER = '0xD4992Fbff51f3E75432569D7F1a808BD02bf0f04';
    const REGISTRY = '0x0727cE415814C23E74B59D754C4020dB2E28651c';
    const TABI = ['function getPoolBalance() external view returns (uint256)'];
    const RABI = ['function getCreatorCount() external view returns (uint256)'];
    const trig = new ethers.Contract(TRIGGER, TABI, rp);
    const reg = new ethers.Contract(REGISTRY, RABI, rp);
    const pool = await trig.getPoolBalance();
    const count = await reg.getCreatorCount();
    const pn = parseFloat(ethers.formatUnits(pool, 6));
    let pd;
    if(pn>=1e9) pd=(pn/1e9).toFixed(1)+'B';
    else if(pn>=1e6) pd=(pn/1e6).toFixed(1)+'M';
    else if(pn>=1e3) pd=(pn/1e3).toFixed(1)+'K';
    else pd=pn.toFixed(2);
    document.getElementById('liveBalance').textContent = pd + ' USDC';
    document.getElementById('liveCreators').textContent = count.toString() + ' creators registered';
  }catch(e){
    document.getElementById('liveBalance').textContent = '—';
  }
}
fetchLiveStats();
setInterval(fetchLiveStats, 30000);
</script>
</body>`);

fs.writeFileSync('index.html', html);
console.log('Done');
