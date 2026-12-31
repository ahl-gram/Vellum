import { execFileSync } from "node:child_process";
const PX="/private/tmp/claude-501/s/966721801775/scratchpad/px";
const raw=v=>execFileSync("magick",[`${PX}/119.${v}.png`,"-alpha","off","-depth","8","rgb:-"],{maxBuffer:1<<28});
const a=raw("all"),b=raw("noname"),c=raw("nomark");
const d=(x,y,i,t)=>Math.max(Math.abs(x[i*3]-y[i*3]),Math.abs(x[i*3+1]-y[i*3+1]),Math.abs(x[i*3+2]-y[i*3+2]))>t;
let mark=0,cov=0,strong=0;for(let i=0;i<a.length/3;i++){if(d(b,c,i,24)){mark++;if(d(a,b,i,24))cov++;if(d(a,b,i,80))strong++}}
console.log("119: Naimnaa picture dots",mark,"changed by the name (letters or edge)",cov,(100*cov/mark).toFixed(0)+"%","strongly changed",strong,(100*strong/mark).toFixed(0)+"%");
