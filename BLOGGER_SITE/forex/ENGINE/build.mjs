// Static daily briefing. All executable code runs here, never in the reader's browser.
import {readFileSync, writeFileSync, readdirSync, mkdirSync, renameSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {strict as assert} from 'node:assert';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const read = path => readFileSync(path, 'utf8');
const h = text => {
  assert.equal(typeof text,'string','문자열 또는 빈 문자열이 필요합니다.');
  return text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replaceAll('"','&quot;').replaceAll("'",'&#39;');
};
const isDate = s => /^\d{4}-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s)) &&
  new Date(s).toISOString().slice(0,10) === s;
const isTime = s => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s);
const join = (rows, render) => rows.map(render).join('\n');
const badges = {key:['hot','★ 발표 예정'],plan:['','발표 예정'],done:['ok','✓ 발표 완료'],
    next:['next','내일 예정'],wait:['wait','결과 확인 중'],tba:['','시각 미정']};
const majors=['EUR/USD','GBP/USD','USD/JPY','USD/CAD','USD/CHF','NZD/USD','AUD/USD'];
const currencies=['EUR','USD','GBP','JPY','CAD','CHF','NZD','AUD'];
function validate(d,day) {
  assert(isDate(day) && d.date===day && isTime(d.asOf),'파일명과 한국 날짜·시각을 확인하세요.');
  assert(d.headline.trim() && d.news.length && d.news.length<=3 && d.windows.length && d.windows.length<=2,'핵심 기사와 주목 시간대가 필요합니다.');
  assert.deepEqual(d.pairs.map(p=>p.pair).sort(),[...majors].sort(),'7개 주요 통화쌍을 한 번씩 포함하세요.');
  for (const p of d.pairs) {
    assert(Object.hasOwn(badges,p.state) && p.event.trim() && p.time.trim(), p.pair);
    if(isTime(p.time) && p.state==='done') assert(p.time<=d.asOf,'페어의 발표 완료 시각을 확인하세요.');
    if(isTime(p.time) && ['key','plan'].includes(p.state)) assert(p.time>=d.asOf,'페어의 예정 시각을 확인하세요.');
  }
  for (const n of d.news) assert(n.title.trim() && n.check.trim() && n.fact.trim() && n.links.length,'뉴스에 사실, 확인 사항, 출처가 필요합니다.');
  for (const w of d.windows) assert(majors.includes(w.pair) && w.note.trim() && w.time.trim(),'주목 구간과 페어를 확인하세요.');
  assert(d.overview.length===5 && new Set(d.overview).size===5 && d.overview.every(k=>Object.hasOwn(d.market,k)),'상단 지표 5개를 확인하세요.');
  for (const m of Object.values(d.market)) {
    assert(m.title.trim() && m.value.trim() && m.change.trim(),'지표명, 값, 변화가 필요합니다.');
    if(m.series) assert(m.series.length>=2 && m.series.every(Number.isFinite),'추이 배열에는 실제 숫자가 2개 이상 필요합니다.');
  }
  for(const e of d.events) {
    assert(['key','plan','done','wait','tba'].includes(e.state) && e.name.trim(),'일정 상태를 확인하세요.');
    if(e.state==='tba'){assert(e.time==='미정');continue}
    assert(isTime(e.time),'일정은 한국시간 HH:MM을 사용하세요.');
    if(e.state==='done') assert(e.time<=d.asOf && e.note.trim(),'미래 일정 또는 근거 없는 완료 처리입니다.');
    if(['key','plan'].includes(e.state)) assert(e.time>=d.asOf,'시각이 지난 발표는 실제 결과를 확인하거나 확인 중으로 표시하세요.');
  }
  const dates=Object.keys(d.referenceRates).sort().reverse();
  assert(dates.length===4 && dates.every(k=>isDate(k)&&k<=day),'기준환율 날짜 4개가 필요합니다.');
  for (const row of Object.values(d.referenceRates)) {
    assert(row.EUR===1 && currencies.every(k=>Number.isFinite(row[k]) && row[k]>0),'ECB 기준환율을 확인하세요.');
  }
  assert(d.sections.sources && d.sections.themes,'주간·월간 추적 항목과 출처가 필요합니다.');
}
function anchor([label,url]){
  const u = new URL(url);
  assert(label.trim() && u.protocol==='https:' && !u.username && !u.password,'출처는 HTTPS 링크만 허용합니다.');
  return '<a href="'+h(u.href)+'" target="_blank" rel="noopener noreferrer">'+h(label)+'</a>';
}
function tone(str) { return /(?:^|\s)\+\d/.test(str)?'up':/(?:^|\s)[−-]\d/.test(str)?'dn':''; }
const signed = s=>'<span class="'+tone(s)+'">'+h(s)+'</span>';
function spark(m) {
  const a=m.series;
  if(!a) return '';
  const lo=Math.min(...a),hi=Math.max(...a);
  const points=a.map((v,i)=>(1+i*98/(a.length-1)).toFixed(2)+','+(hi===lo?12:22-20*(v-lo)/(hi-lo)).toFixed(2)).join(' ');
  return '<svg class="trace '+tone(m.change)+'" role="img" aria-label="'+h(m.title)+' '+a.length+'개 관측값, '+a[0]+'에서 '+a.at(-1)+'" viewBox="0 0 100 24" preserveAspectRatio="none"><polyline points="'+points+'" stroke="currentColor" stroke-width="1.7" vector-effect="non-scaling-stroke" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>';
}
function metric(m){
  return '<div class="metric"><div><b>'+h(m.title)+'</b><span class="s">'+h(m.sub)+'</span></div>'+(spark(m)||'<span></span>')+'<div><b>'+h(m.value)+'</b><div class="move">'+signed(m.change)+'</div></div></div>';
}
function ticker(m){
  return '<div><div class="s">'+h(m.short||m.title)+'</div><strong>'+h(m.value)+'</strong><div class="delta '+tone(m.change)+'">'+h(m.change)+spark(m)+'</div></div>';
}
function badge(state){
  const [cl,txt]=badges[state];
  return '<span class="flag '+cl+'">'+txt+'</span>';
}
function pair(p,i) {
  const entries=join(p.details,([name,detail])=>'<span>'+(name?'<b>'+h(name)+'</b>　':'')+h(detail)+'</span>');
  const quick=join(p.metrics,([name,v])=>'<span>'+h(name)+' <b>'+h(v)+'</b></span>');
  return '<details class="one"><summary class="pairline"><span class="num">'+(i+1)+'</span><span class="symbol"><b>'+h(p.pair)+'</b><span class="money">'+h(p.price)+'　'+signed(p.change)+'</span></span><span class="focus"><time>'+h(p.time)+'</time>'+badge(p.state)+'</span><span class="event">'+h(p.event)+'</span></summary><div class="explore">'+entries+'<div class="quick">'+quick+'</div></div></details>';
}
function fold(id,title,sub,body){
  return '<details id="'+h(id)+'" class="box fold"><summary><span><b>'+h(title)+'</b><small>'+h(sub)+'</small></span></summary><div class="body">'+body+'</div></details>';
}
function calendar(d){
  const rows=[...d.events].sort((a,b)=>(a.time==='미정'?'99:99':a.time).localeCompare(b.time==='미정'?'99:99':b.time));
  const body=join(rows,e=>'<div class="row"><time>'+h(e.time)+'</time><b>'+h(e.name)+'</b>'+badge(e.state)+'<div class="note">'+h(e.note)+'</div></div>');
  const done=rows.filter(e=>e.state==='done'),key=rows.filter(e=>e.state==='key');
  const summary=rows.length+'건 중 '+done.length+'건 완료'+(done.length?' ('+done.slice(0,2).map(e=>e.name).join(' · ')+(done.length>2?' 외':'')+')':'')+(key.length?'　★ '+[...new Set(key.map(e=>e.time))].join(' / '):'');
  
  return fold('agenda','발표 일정과 결과',summary,body);
}
function strength(d) {
  const dates=Object.keys(d.referenceRates).sort().reverse(),periods=[1,5,20];
  const md=s=>s.slice(5).replace('-','/');
  const tabs=join(periods,p=>'<input type="radio" name="fxspan" id="fx'+p+'" '+(p===1?'checked':'')+'><label for="fx'+p+'">'+p+'거래일</label>');
  const views=join(periods,(p,i)=>{
    const old=d.referenceRates[dates[i+1]],now=d.referenceRates[dates[0]];
    const ratio=k=>old[k]/now[k];
    const scores=currencies.map(k=>[k,currencies.filter(j=>k!==j).reduce((sum,j)=>sum+100*(ratio(k)/ratio(j)-1),0)/7]).sort((a,b)=>b[1]-a[1]);
    const peak=Math.max(...scores.map(([,v])=>Math.abs(v)))||1;
    const bars=join(scores,([k,v])=>{
      const text=(v<0?'−':v>0?'+':'')+Math.abs(v).toFixed(2)+'%';
      return '<div class="brow"><b>'+k+'</b><span class="axis" aria-hidden="true"><i class="'+(v<0?'negative':'')+'" style="width:'+(Math.abs(v)*50/peak).toFixed(3)+'%"></i></span>'+signed(text)+'</div>';
    });
    const count=currencies.filter(k=>ratio('USD')>ratio(k)).length;
    return '<div class="comparison c'+p+'"><div class="s">ECB 기준환율 · '+md(dates[i+1])+' → '+md(dates[0])+'</div><div class="bgrid">'+bars+'</div><div class="breadth"><span>달러가 강세인 상대 통화</span><b>'+count+' / 7</b></div></div>';
  });
  return '<aside class="box inside strength"><h2>8개 통화 상대 강도</h2><p class="hint">각 통화가 나머지 7개 통화 대비 움직인 평균</p><div class="seg" role="radiogroup" aria-label="통화 강도 계산 기간">'+tabs+'</div>'+views+'<div class="watchline">'+join(d.next,([k,v])=>'<div><strong>'+h(k)+'</strong>'+h(v)+'</div>')+'</div></aside>';
}
function table([cols,...rows]){
  assert(cols.length && rows.length && rows.every(row=>row.length===cols.length),'표의 열 수를 확인하세요.');
  return '<table class="tab"><thead><tr>'+join(cols,c=>'<th scope="col">'+h(c)+'</th>')+'</tr></thead><tbody>'+join(rows,row=>'<tr>'+join(row,(value,i)=>'<td data-col="'+h(cols[i])+'">'+signed(value)+'</td>')+'</tr>')+'</tbody></table>';
}
function block(b){
  if(b.table) return table(b.table);
  if(b.links) return '<div class="sources">'+join(b.links,anchor)+'</div>';
  if(b.heading) return '<h3>'+h(b.heading)+'</h3>';
  if(b.box) return '<div class="noteBox">'+h(b.box)+'</div>';
  if(b.hint) return '<p class="hint">'+h(b.hint)+'</p>';
  return '<p>'+h(b.text)+'</p>';
}
function section([key,s]) {
  assert(/^[a-z]+$/.test(key) && !['agenda','majors','global','fxatlas'].includes(key),'섹션 이름을 확인하세요.');
  return fold(key,s.title,s.subtitle,join(s.blocks,block));
}
function article(n) {
  return '<article class="story"><div class="slug"><b>'+h(n.currency)+'</b>· '+h(n.time)+'</div><div><h3>'+h(n.title)+'</h3><p class="fact">'+h(n.fact)+'</p></div><p class="watch"><b>확인</b>'+h(n.check)+'</p><div class="byline">'+join(n.links,anchor)+'</div></article>';
}
function highlight(w){
  return '<div><div class="leadline"><b>'+h(w.pair)+'</b><time>'+h(w.time)+'</time><span class="amber">'+h(w.label??'주목')+'</span></div><p>'+h(w.note)+'</p></div>';
}
function render(d) {
  const date=d.date.replaceAll('-','. ')+'. ('+'일월화수목금토'[new Date(d.date).getUTCDay()]+')';
  const metrics=Object.values(d.market).filter(m=>!m.overviewOnly);
  const parts={
    date,asOf:d.asOf,style:read('style.css'),headline:h(d.headline),
    windows:join(d.windows,highlight),news:join(d.news,article),
    crosscheck:'<div class="cross"><b>'+h(d.crosscheck.title)+'</b><p>'+h(d.crosscheck.text)+'</p></div>',
    overview:join(d.overview,k=>ticker(d.market[k])),marketNote:h(d.marketNote),
    agenda:calendar(d),pairs:join(d.pairs,pair),strength:strength(d),
    common:'<div class="signal"><b>'+h(d.commonEvent[0])+'</b><span>'+h(d.commonEvent[1])+'</span></div>',
    pairNote:h(d.pairNote),themes:section(['themes',d.sections.themes]),
    global:fold('global','글로벌 시장 지표 '+metrics.length+'개','주식 · 변동성 · 채권 · 원자재 · 역외 위안화','<div class="grid2">'+join(metrics,metric)+'</div><p class="hint">'+h(d.globalNote)+'</p>'),
    sections:join(Object.entries(d.sections).filter(([k])=>k!=='themes'),section)
  };
  return read('layout.html').replace(/{{(\w+)}}/g,(_,k)=>{assert(Object.hasOwn(parts,k),k);return parts[k]});
}
const [mode,arg,...extra]=process.argv.slice(2);
assert(!extra.length && (!mode || (mode==='--baseline' && arg===undefined) || (['--date','--expect'].includes(mode)&&isDate(arg))), 'node ENGINE/build.mjs [--baseline | --expect YYYY-MM-DD | --date YYYY-MM-DD]');
let day,data;
if(mode==='--baseline'){
  data=JSON.parse(read('fixtures/baseline.json'));
  day=data.date;
}else{
  const files=readdirSync('../DATA').filter(n=>n.endsWith('.json')).sort();
  assert(files.length && files.every(n=>isDate(n.slice(0,-5))),'DATA에는 YYYY-MM-DD.json을 넣으세요.');
  const latest=files.at(-1).slice(0,-5);
  if(mode==='--expect') assert.equal(latest,arg,'발행 대상 날짜가 최신 파일과 다릅니다.');
  day=mode==='--date'?arg:latest;
  data=JSON.parse(read('../DATA/'+day+'.json'));
}
validate(data,day);
const html=render(data);
assert(!/<(?:script|form|iframe|object|embed)\b|type="file"|{{\w+}}/i.test(html),'생성한 문서의 마크업을 확인하세요.');
mkdirSync('dist',{recursive:true});
writeFileSync('dist/.index.tmp',html);
renameSync('dist/.index.tmp','dist/index.html');
console.log(day+' '+data.asOf+' KST · '+data.news.length+' headlines · '+data.events.length+' events · '+data.pairs.length+' pairs → dist/index.html');
