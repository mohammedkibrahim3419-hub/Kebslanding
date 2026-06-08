const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace(
  '<div class="hero-btns">',
  `<div style="background:rgba(255,68,102,0.05);border:1px solid rgba(255,68,102,0.2);border-radius:10px;padding:16px;margin-bottom:28px;font-size:13px;color:#aaa;line-height:1.8;">
  <span style="color:#ff4466;font-weight:700;">The problem:</span> Invoices sit in inboxes. Payments arrive 30-90 days late. Creators, contractors, and suppliers do the work and wait for humans to approve money that was already earned.
  </div>
  <div class="hero-btns">`
);
fs.writeFileSync('index.html', html);
console.log('Done');
