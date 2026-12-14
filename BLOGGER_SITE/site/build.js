import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
const read=path=>readFileSync(new URL(path,import.meta.url),'utf8');
const tokens={CSS:'src/styles/global.css',JS:'src/scripts/main.js',HEADER:'src/components/header.xml',SIDEBAR:'src/components/sidebar.xml',FOOTER:'src/components/footer.xml',DEFAULTS:'src/engine/default-markups.xml',BLOG:'src/engine/blog.xml',FEATURED:'src/engine/featured-post.xml',LABELS:'src/engine/labels.xml',CARD:'src/components/solution-card.xml'};
let xml=read('src/layout.xml');
for(const [name,path] of Object.entries(tokens)){const token=`@@${name}@@`;if(xml.split(token).length!==2)throw Error(`Expected one ${token}`);let value=read(path).trimEnd();if(name==='CSS'||name==='JS')value=value.replaceAll(']]>',']]]]><![CDATA[>');xml=xml.replace(token,()=>value);}
if(/@@[A-Z]+@@/.test(xml))throw Error('Unresolved template token');
const output=new URL('dist/theme.xml',import.meta.url);
if(process.argv.includes('--check')){if(readFileSync(output,'utf8')!==xml)throw Error('dist/theme.xml is stale');console.log('Theme matches sources');}else{mkdirSync(new URL('dist/',import.meta.url),{recursive:true});writeFileSync(output,xml);console.log('Built dist/theme.xml');}
