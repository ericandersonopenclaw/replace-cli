#!/usr/bin/env bun
const input = await new Promise(r => {let d='';process.stdin.on('data',c=>d+=c).on('end',()=>r(d))});
const [a, b] = process.argv.slice(2);
console.log(input.split(a).join(b));
