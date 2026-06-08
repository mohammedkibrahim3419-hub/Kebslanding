const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const usersSection = `
<section style="padding:60px 24px;max-width:640px;margin:0 auto;">
  <div style="font-size:11px;color:#00ff88;text-transform:uppercase;letter-spacing:2px;margin-bottom:12px;">Who it's for</div>
  <div style="font-size:26px;font-weight:900;margin-bottom:28px;">Anyone who waits to get paid.</div>
  <div style="display:grid;gap:10px;">
    <div style="background:#111;border:1px solid #1a1a1a;border-radius:10px;padding:16px;display:flex;gap:12px;align-items:flex-start;">
      <span style="font-size:20px;">🎨</span>
      <div><div style="font-weight:700;margin-bottom:4px;">Creators</div><div style="font-size:13px;color:#666;">Post content. Hit your numbers. Get paid. No invoice needed.</div></div>
    </div>
    <div style="background:#111;border:1px solid #1a1a1a;border-radius:10px;padding:16px;display:flex;gap:12px;align-items:flex-start;">
      <span style="font-size:20px;">🏢</span>
      <div><div style="font-weight:700;margin-bottom:4px;">Brands</div><div style="font-size:13px;color:#666;">Fund the pool. Set the rules. Contract handles the rest.</div></div>
    </div>
    <div style="background:#111;border:1px solid #1a1a1a;border-radius:10px;padding:16px;display:flex;gap:12px;align-items:flex-start;">
      <span style="font-size:20px;">💼</span>
      <div><div style="font-weight:700;margin-bottom:4px;">Freelancers</div><div style="font-size:13px;color:#666;">Deliver the work. Money moves. No waiting.</div></div>
    </div>
  </div>
</section>`;

html = html.replace('<div class="built-on">', usersSection + '<div class="built-on">');
fs.writeFileSync('index.html', html);
console.log('Done');
