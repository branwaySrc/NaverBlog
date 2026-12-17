import assert from 'node:assert/strict';
export function calculate(pair, bars, day){
 assert(bars.length>=31,pair+' insufficient bars');
 const pip=pair==='USD/JPY'?0.01:0.0001;
 const ranges=bars.map(([date,o,h,l,c],i)=>{
   assert(/^\d{4}-\d\d-\d\d$/.test(date)&&new Date(date).toISOString().slice(0,10)===date&&date<=day&&(!i||date>bars[i-1][0]));
   assert([o,h,l,c].every(x=>Number.isFinite(x)&&x>0)&&l<=Math.min(o,c)&&h>=Math.max(o,c),pair+' OHLC');
   const prev=i?bars[i-1][4]:o;
   return [(h-l)/pip,(Math.max(prev,h)-Math.min(prev,l))/pip];
 });
 const avg=(n,k)=>ranges.slice(-1-n,-1).reduce((s,r)=>s+r[k],0)/n;
 const atr=avg(14,1),range=ranges.at(-1)[0];
 assert(atr>0);
 return [range,avg(5,0),avg(20,0),atr,100*range/atr];
}
