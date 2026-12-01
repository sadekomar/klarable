import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs';
const b='/root/repos/klarable/brand/concepts/';
const u=p=>'data:image/svg+xml;base64,'+fs.readFileSync(b+p).toString('base64');
const ch=u('R2-blocks/expressions/'+fs.readdirSync(b+'R2-blocks/expressions').find(f=>f.includes('01')));
const rows=['a-sturdy','b-engineered','c-humanist','d-bridge'].map(d=>`<div class=r><img src="${ch}" style="height:110px"><img src="${u('R2-wordmark/latin/'+d+'.svg')}" style="height:70px"><span>${d}</span></div>`).join('');
const ar=['a-sturdy-ar','c-humanist-ar'].map(d=>`<div class=r><img src="${u('R2-wordmark/arabic/'+d+'.svg')}" style="height:90px"><span>${d}</span></div>`).join('');
const html=`<body style="margin:0;padding:30px;background:#f3f1ec;font:14px system-ui"><style>.r{display:flex;align-items:center;gap:30px;margin:18px 0}span{color:#888}</style>${rows}${ar}</body>`;
const br=await chromium.launch(); const p=await br.newPage({viewport:{width:1100,height:900}}); await p.setContent(html); await p.screenshot({path:'/root/repos/klarable/brand/reviews/R2/wordmark-with-block.png',fullPage:true}); await br.close();
