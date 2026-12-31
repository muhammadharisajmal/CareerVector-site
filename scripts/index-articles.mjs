import { readFileSync, writeFileSync } from 'node:fs';
const input = readFileSync('src/data/articles.ts','utf8');
const data = JSON.parse(input.slice(input.indexOf('=')+1).trim().replace(/;$/,''));
const entries = data.map(({id,slug,title,category,readTime,summary})=>({id,slug,title,category,readTime,summary}));
writeFileSync('src/data/articleIndex.ts','export const articles = '+JSON.stringify(entries,null,2)+';\n');
