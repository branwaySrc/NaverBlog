import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
const read=path=>readFileSync(new URL(path,import.meta.url),'utf8');
const tokens=Object.freeze({
  "SKIN": "src/styles/global.css",
  "FAVORITES_UI_CSS": "src/styles/favorites-ui.css",
  "FAVORITES_PAGE_CSS": "src/styles/favorites-page.css",
  "TEMPLATE_SKIN": "src/styles/template-skin.xml",
  "NAVBAR": "src/components/navbar.xml",
  "HEADER": "src/components/header.xml",
  "BLOG": "src/engine/blog.xml",
  "FEATURED": "src/engine/featured-post.xml",
  "SIDEBAR": "src/components/sidebar.xml",
  "FOOTER": "src/components/footer.xml",
  "FAVORITES_JS": "src/scripts/favorites.js",
  "JS": "src/scripts/main.js",
  "FAVORITES_UI_JS": "src/scripts/favorites-ui.js",
  "FAVORITES_PAGE_JS": "src/scripts/favorites-page.js",
  "MACROS": "src/engine/sections.xml",
  "SECTION_CONTENTS": "src/engine/section-contents.xml",
  "LABELS": "src/engine/labels.xml",
  "CARD": "src/components/solution-card.xml"
});
const seen=new Set();
function expand(source){
  return source.replace(/@@([A-Z_]+)@@/g,(_,name)=>{
    if(!Object.hasOwn(tokens,name)||seen.has(name))throw Error('Unknown, duplicate or cyclic token: '+name);
    seen.add(name);
    let value=read(tokens[name]);
    // This script is placed in XML text, not CDATA. Preserve original XML escaping.
    if(name==='JS'||name==='FAVORITES_JS'||name==='FAVORITES_UI_JS'||name==='FAVORITES_PAGE_JS')value=value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll("'",'&#39;');
    return expand(value);
  });
}
const xml=expand(read('src/layout.xml'));
if(seen.size!==Object.keys(tokens).length||/@@[A-Z_]+@@/.test(xml))throw Error('Missing or unresolved token');
const output=new URL('dist/theme.xml',import.meta.url);
if(process.argv.includes('--check')){
  if(readFileSync(output,'utf8')!==xml)throw Error('dist/theme.xml is stale');
  console.log('Theme matches sources');
}else{
  mkdirSync(new URL('dist/',import.meta.url),{recursive:true});writeFileSync(output,xml);console.log('Built dist/theme.xml');
}
