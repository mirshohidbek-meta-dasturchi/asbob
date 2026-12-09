// js/products.js dagi narx/nom/mavjudlikni api/_catalog.json ga ko‘chiradi.
// Ishga tushirish: npm run sync-catalog
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const win = { UM: {} };
new Function('window', 'UM', fs.readFileSync(path.join(root, 'js/products.js'), 'utf8'))(win, win.UM);
const list = win.UM.PRODUCTS;
const out = {};
for (const p of list) out[p.id] = { code: p.code, price: p.price, name: p.name.uz, stock: p.stock };
fs.writeFileSync(path.join(root, 'api/_catalog.json'), JSON.stringify(out, null, 1));
console.log(`api/_catalog.json yangilandi: ${list.length} ta mahsulot`);
